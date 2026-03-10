"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { WsClient, type WsConnectionState } from "@/lib/websocket/ws-client";
import { env } from "@/lib/config/env";
import { useAuth } from "./auth-provider";

type MessageHandler = (data: unknown) => void;

interface WSContextValue {
  isConnected: boolean;
  connectionState: WsConnectionState;
  send: (type: string, payload: unknown) => void;
  subscribe: (eventType: string, handler: MessageHandler) => () => void;
}

const WSContext = createContext<WSContextValue | undefined>(undefined);

export function WebSocketProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const clientRef = useRef<WsClient | null>(null);
  const [connectionState, setConnectionState] = useState<WsConnectionState>("disconnected");

  useEffect(() => {
    if (!isAuthenticated) {
      clientRef.current?.close();
      clientRef.current = null;
      setConnectionState("disconnected");
      return;
    }

    const token = localStorage.getItem("access_token") ?? "";
    const client = new WsClient({ url: env.wsUrl, token, maxReconnectAttempts: 3 });

    client.onStateChange((state) => {
      setConnectionState(state);
    });

    client.connect();
    clientRef.current = client;

    return () => {
      client.close();
      clientRef.current = null;
    };
  }, [isAuthenticated]);

  const send = useCallback((type: string, payload: unknown) => {
    clientRef.current?.send(type, payload);
  }, []);

  const subscribe = useCallback((eventType: string, handler: MessageHandler) => {
    if (!clientRef.current) {
      // Return a no-op unsubscribe if not connected
      return () => {};
    }
    return clientRef.current.subscribe(eventType, handler);
  }, []);

  const value = useMemo<WSContextValue>(
    () => ({
      isConnected: connectionState === "connected",
      connectionState,
      send,
      subscribe,
    }),
    [connectionState, send, subscribe],
  );

  return <WSContext.Provider value={value}>{children}</WSContext.Provider>;
}

export function useWebSocket(): WSContextValue {
  const ctx = useContext(WSContext);
  if (!ctx) {
    throw new Error("useWebSocket must be used within a WebSocketProvider");
  }
  return ctx;
}
