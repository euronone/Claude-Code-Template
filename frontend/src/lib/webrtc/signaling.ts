import { WsClient } from "@/lib/websocket/ws-client";

export interface SignalingCallbacks {
  onOffer?: (offer: RTCSessionDescriptionInit, fromUserId: string) => void;
  onAnswer?: (answer: RTCSessionDescriptionInit, fromUserId: string) => void;
  onIceCandidate?: (candidate: RTCIceCandidateInit, fromUserId: string) => void;
  onCallEnded?: (fromUserId: string) => void;
}

/**
 * Signaling service for WebRTC peer connections.
 * Uses the existing WebSocket client as the transport layer
 * for exchanging SDP offers/answers and ICE candidates.
 */
export class SignalingService {
  private wsClient: WsClient;
  private callbacks: SignalingCallbacks;
  private unsubscribers: Array<() => void> = [];

  constructor(wsClient: WsClient, callbacks: SignalingCallbacks = {}) {
    this.wsClient = wsClient;
    this.callbacks = callbacks;
    this.registerHandlers();
  }

  /**
   * Sends an SDP offer to a remote peer via WebSocket.
   */
  sendOffer(targetUserId: string, offer: RTCSessionDescriptionInit): void {
    this.wsClient.send("webrtc:offer", {
      targetUserId,
      sdp: offer,
    });
  }

  /**
   * Sends an SDP answer to a remote peer via WebSocket.
   */
  sendAnswer(targetUserId: string, answer: RTCSessionDescriptionInit): void {
    this.wsClient.send("webrtc:answer", {
      targetUserId,
      sdp: answer,
    });
  }

  /**
   * Sends an ICE candidate to a remote peer via WebSocket.
   */
  sendIceCandidate(targetUserId: string, candidate: RTCIceCandidateInit): void {
    this.wsClient.send("webrtc:ice-candidate", {
      targetUserId,
      candidate,
    });
  }

  /**
   * Notifies the remote peer that the call has ended.
   */
  sendCallEnded(targetUserId: string): void {
    this.wsClient.send("webrtc:call-ended", {
      targetUserId,
    });
  }

  /**
   * Updates the signaling callbacks after construction.
   */
  setCallbacks(callbacks: Partial<SignalingCallbacks>): void {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  /**
   * Registers WebSocket event handlers for incoming signaling messages.
   */
  private registerHandlers(): void {
    const offerUnsub = this.wsClient.subscribe("webrtc:offer", (data) => {
      const payload = data as { fromUserId: string; sdp: RTCSessionDescriptionInit };
      if (this.callbacks.onOffer) {
        this.callbacks.onOffer(payload.sdp, payload.fromUserId);
      }
    });
    this.unsubscribers.push(offerUnsub);

    const answerUnsub = this.wsClient.subscribe("webrtc:answer", (data) => {
      const payload = data as { fromUserId: string; sdp: RTCSessionDescriptionInit };
      if (this.callbacks.onAnswer) {
        this.callbacks.onAnswer(payload.sdp, payload.fromUserId);
      }
    });
    this.unsubscribers.push(answerUnsub);

    const iceCandidateUnsub = this.wsClient.subscribe("webrtc:ice-candidate", (data) => {
      const payload = data as { fromUserId: string; candidate: RTCIceCandidateInit };
      if (this.callbacks.onIceCandidate) {
        this.callbacks.onIceCandidate(payload.candidate, payload.fromUserId);
      }
    });
    this.unsubscribers.push(iceCandidateUnsub);

    const callEndedUnsub = this.wsClient.subscribe("webrtc:call-ended", (data) => {
      const payload = data as { fromUserId: string };
      if (this.callbacks.onCallEnded) {
        this.callbacks.onCallEnded(payload.fromUserId);
      }
    });
    this.unsubscribers.push(callEndedUnsub);
  }

  /**
   * Cleans up all WebSocket subscriptions.
   */
  destroy(): void {
    for (const unsub of this.unsubscribers) {
      unsub();
    }
    this.unsubscribers = [];
  }
}
