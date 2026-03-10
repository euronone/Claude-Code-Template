"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type ConnectionState = "connecting" | "connected" | "disconnected" | "error";

type MessageHandler = (data: unknown) => void;

interface UseWebSocketReturn {
  isConnected: boolean;
  send: (event: string, data: unknown) => void;
  subscribe: (event: string, handler: MessageHandler) => () => void;
  connectionState: ConnectionState;
}

interface UseWebSocketOptions {
  url?: string;
  autoConnect?: boolean;
  maxRetries?: number;
}

const DEFAULT_URL = "ws://localhost:8000/ws";
const BASE_DELAY_MS = 1000;
const MAX_DELAY_MS = 30000;

export function useWebSocket(options?: UseWebSocketOptions): UseWebSocketReturn {
  const {
    url = DEFAULT_URL,
    autoConnect = true,
    maxRetries = 5,
  } = options ?? {};

  const [connectionState, setConnectionState] = useState<ConnectionState>("disconnected");
  const wsRef = useRef<WebSocket | null>(null);
  const listenersRef = useRef<Map<string, Set<MessageHandler>>>(new Map());
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    setConnectionState("connecting");

    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setConnectionState("connected");
        retryCountRef.current = 0;
      };

      ws.onmessage = (event: MessageEvent) => {
        try {
          const parsed = JSON.parse(event.data as string) as {
            event: string;
            data: unknown;
          };
          const handlers = listenersRef.current.get(parsed.event);
          if (handlers) {
            handlers.forEach((handler) => handler(parsed.data));
          }
        } catch {
          // Ignore malformed messages
        }
      };

      ws.onclose = () => {
        setConnectionState("disconnected");
        wsRef.current = null;

        if (retryCountRef.current < maxRetries) {
          const delay = Math.min(
            BASE_DELAY_MS * Math.pow(2, retryCountRef.current),
            MAX_DELAY_MS
          );
          retryCountRef.current += 1;
          retryTimerRef.current = setTimeout(connect, delay);
        }
      };

      ws.onerror = () => {
        setConnectionState("error");
      };
    } catch {
      setConnectionState("error");
    }
  }, [url, maxRetries]);

  useEffect(() => {
    if (autoConnect) {
      // Mock: simulate connected state for demo
      setConnectionState("connected");
    }

    return () => {
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
      wsRef.current?.close();
    };
  }, [autoConnect, connect]);

  const send = useCallback((event: string, data: unknown) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ event, data }));
    }
    // In mock mode, simulate echo by notifying subscribers
    const handlers = listenersRef.current.get(event);
    if (handlers) {
      handlers.forEach((handler) => handler(data));
    }
  }, []);

  const subscribe = useCallback((event: string, handler: MessageHandler): (() => void) => {
    if (!listenersRef.current.has(event)) {
      listenersRef.current.set(event, new Set());
    }
    listenersRef.current.get(event)!.add(handler);

    return () => {
      listenersRef.current.get(event)?.delete(handler);
    };
  }, []);

  return {
    isConnected: connectionState === "connected",
    send,
    subscribe,
    connectionState,
  };
}
