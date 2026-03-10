type MessageHandler = (data: unknown) => void;

/** WebSocket connection states. */
export type WsConnectionState =
  | "connecting"
  | "connected"
  | "disconnected"
  | "reconnecting";

interface WsClientOptions {
  /** WebSocket server URL. */
  url: string;
  /** JWT auth token appended as query parameter. */
  token: string;
  /** Heartbeat ping interval in milliseconds. Default: 30000. */
  heartbeatInterval?: number;
  /** Maximum reconnection delay in milliseconds. Default: 30000. */
  maxReconnectDelay?: number;
  /** Maximum number of reconnection attempts. Default: Infinity. */
  maxReconnectAttempts?: number;
}

/**
 * WebSocket client with automatic reconnection, heartbeat, and event handling.
 *
 * Features:
 * - Automatic reconnection with exponential backoff (1s, 2s, 4s, 8s... max 30s)
 * - Heartbeat ping every 30 seconds to detect stale connections
 * - Event emitter pattern for subscribing to message types
 * - Connection state tracking
 */
export class WsClient {
  private ws: WebSocket | null = null;
  private listeners: Map<string, Set<MessageHandler>> = new Map();
  private stateListeners: Set<(state: WsConnectionState) => void> = new Set();
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private intentionallyClosed = false;

  private readonly url: string;
  private readonly token: string;
  private readonly heartbeatInterval: number;
  private readonly maxReconnectDelay: number;
  private readonly maxReconnectAttempts: number;

  private _state: WsConnectionState = "disconnected";

  constructor(options: WsClientOptions) {
    this.url = options.url;
    this.token = options.token;
    this.heartbeatInterval = options.heartbeatInterval ?? 30_000;
    this.maxReconnectDelay = options.maxReconnectDelay ?? 30_000;
    this.maxReconnectAttempts = options.maxReconnectAttempts ?? Infinity;
  }

  /** Current connection state. */
  get state(): WsConnectionState {
    return this._state;
  }

  /** Opens the WebSocket connection. */
  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return;
    }

    this.intentionallyClosed = false;
    this.setState("connecting");

    const separator = this.url.includes("?") ? "&" : "?";
    const wsUrl = `${this.url}${separator}token=${encodeURIComponent(this.token)}`;

    this.ws = new WebSocket(wsUrl);

    this.ws.onopen = () => {
      this.reconnectAttempts = 0;
      this.setState("connected");
      this.startHeartbeat();
    };

    this.ws.onmessage = (event: MessageEvent) => {
      this.handleMessage(event);
    };

    this.ws.onclose = () => {
      this.stopHeartbeat();

      if (!this.intentionallyClosed) {
        this.setState("reconnecting");
        this.scheduleReconnect();
      } else {
        this.setState("disconnected");
      }
    };

    this.ws.onerror = () => {
      // onclose will fire after onerror, reconnection handled there
    };
  }

  /**
   * Sends a typed message over the WebSocket connection.
   * Messages are JSON-serialized with a `type` and `payload` structure.
   */
  send(type: string, payload: unknown): void {
    if (this.ws?.readyState !== WebSocket.OPEN) {
      throw new Error(
        `Cannot send message: WebSocket is ${this._state}`
      );
    }

    this.ws.send(JSON.stringify({ type, payload }));
  }

  /**
   * Subscribes to messages of a given event type.
   * Returns an unsubscribe function.
   */
  subscribe(eventType: string, handler: MessageHandler): () => void {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }

    this.listeners.get(eventType)!.add(handler);

    return () => {
      this.unsubscribe(eventType, handler);
    };
  }

  /** Removes a specific handler for an event type. */
  unsubscribe(eventType: string, handler: MessageHandler): void {
    const handlers = this.listeners.get(eventType);
    if (handlers) {
      handlers.delete(handler);
      if (handlers.size === 0) {
        this.listeners.delete(eventType);
      }
    }
  }

  /** Registers a listener for connection state changes. */
  onStateChange(listener: (state: WsConnectionState) => void): () => void {
    this.stateListeners.add(listener);
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  /** Closes the WebSocket connection permanently. */
  close(): void {
    this.intentionallyClosed = true;
    this.stopHeartbeat();
    this.clearReconnect();
    this.ws?.close();
    this.ws = null;
    this.setState("disconnected");
  }

  private setState(state: WsConnectionState): void {
    this._state = state;
    for (const listener of this.stateListeners) {
      listener(state);
    }
  }

  private handleMessage(event: MessageEvent): void {
    let parsed: { type?: string; payload?: unknown };

    try {
      parsed = JSON.parse(String(event.data)) as {
        type?: string;
        payload?: unknown;
      };
    } catch {
      return;
    }

    if (parsed.type === "pong") {
      return;
    }

    const eventType = parsed.type;
    if (!eventType) {
      return;
    }

    const handlers = this.listeners.get(eventType);
    if (handlers) {
      for (const handler of handlers) {
        handler(parsed.payload);
      }
    }

    // Also notify wildcard subscribers
    const wildcardHandlers = this.listeners.get("*");
    if (wildcardHandlers) {
      for (const handler of wildcardHandlers) {
        handler({ type: eventType, payload: parsed.payload });
      }
    }
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    this.heartbeatTimer = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ type: "ping" }));
      }
    }, this.heartbeatInterval);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer !== null) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      this.setState("disconnected");
      return;
    }

    // Exponential backoff: 1s, 2s, 4s, 8s, 16s, max 30s
    const delay = Math.min(
      1000 * Math.pow(2, this.reconnectAttempts),
      this.maxReconnectDelay
    );

    this.reconnectTimer = setTimeout(() => {
      this.reconnectAttempts++;
      this.connect();
    }, delay);
  }

  private clearReconnect(): void {
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }
}
