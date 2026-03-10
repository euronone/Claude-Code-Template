import { WsClient, type WsConnectionState } from "./ws-client";

type TopicHandler = (data: unknown) => void;

interface TopicSubscription {
  topic: string;
  handler: TopicHandler;
}

/**
 * Manages multiple topic subscriptions over a single WebSocket connection.
 *
 * Topics are server-side channels that the client subscribes to (e.g., "ticket:123").
 * The manager tracks active subscriptions and re-subscribes automatically on reconnect.
 */
export class WsManager {
  private client: WsClient;
  private subscriptions: Map<string, Set<TopicHandler>> = new Map();
  private cleanupFns: Map<string, () => void> = new Map();

  constructor(client: WsClient) {
    this.client = client;

    // Re-subscribe to all topics after reconnection
    this.client.onStateChange((state: WsConnectionState) => {
      if (state === "connected") {
        this.resubscribeAll();
      }
    });
  }

  /**
   * Subscribes to a topic. Sends a subscribe message to the server
   * and registers a local handler for messages on that topic.
   *
   * @returns An unsubscribe function.
   */
  subscribeTopic(topic: string, handler: TopicHandler): () => void {
    const isNewTopic = !this.subscriptions.has(topic);

    if (!this.subscriptions.has(topic)) {
      this.subscriptions.set(topic, new Set());
    }

    this.subscriptions.get(topic)!.add(handler);

    // Register event listener on the WsClient for this topic
    if (isNewTopic) {
      const unsubscribe = this.client.subscribe(topic, (data: unknown) => {
        const handlers = this.subscriptions.get(topic);
        if (handlers) {
          for (const h of handlers) {
            h(data);
          }
        }
      });

      this.cleanupFns.set(topic, unsubscribe);

      // Notify server of subscription
      if (this.client.state === "connected") {
        this.client.send("subscribe", { topic });
      }
    }

    return () => {
      this.unsubscribeTopic(topic, handler);
    };
  }

  /**
   * Removes a handler from a topic subscription.
   * If no handlers remain, unsubscribes from the topic on the server.
   */
  unsubscribeTopic(topic: string, handler: TopicHandler): void {
    const handlers = this.subscriptions.get(topic);
    if (!handlers) {
      return;
    }

    handlers.delete(handler);

    if (handlers.size === 0) {
      this.subscriptions.delete(topic);

      // Clean up event listener
      const cleanup = this.cleanupFns.get(topic);
      if (cleanup) {
        cleanup();
        this.cleanupFns.delete(topic);
      }

      // Notify server of unsubscription
      if (this.client.state === "connected") {
        this.client.send("unsubscribe", { topic });
      }
    }
  }

  /**
   * Returns a list of all currently active topic subscriptions.
   */
  getActiveTopics(): string[] {
    return Array.from(this.subscriptions.keys());
  }

  /**
   * Checks whether a topic has active subscribers.
   */
  isSubscribed(topic: string): boolean {
    return this.subscriptions.has(topic) && this.subscriptions.get(topic)!.size > 0;
  }

  /**
   * Unsubscribes from all topics and cleans up.
   */
  unsubscribeAll(): void {
    for (const [topic] of this.subscriptions) {
      const cleanup = this.cleanupFns.get(topic);
      if (cleanup) {
        cleanup();
      }

      if (this.client.state === "connected") {
        this.client.send("unsubscribe", { topic });
      }
    }

    this.subscriptions.clear();
    this.cleanupFns.clear();
  }

  /**
   * Re-subscribes to all active topics on the server.
   * Called automatically after reconnection.
   */
  private resubscribeAll(): void {
    for (const topic of this.subscriptions.keys()) {
      this.client.send("subscribe", { topic });
    }
  }
}
