"use client";

import { useState, useCallback } from "react";

type ToastType = "info" | "success" | "warning" | "error";

interface ToastOptions {
  type: ToastType;
  title: string;
  message: string;
  duration?: number;
}

interface Toast extends ToastOptions {
  id: string;
}

interface UseToastReturn {
  showToast: (options: ToastOptions) => void;
  toasts: Toast[];
  dismissToast: (id: string) => void;
}

export function useToast(): UseToastReturn {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (options: ToastOptions) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const toast: Toast = { id, ...options };
      setToasts((prev) => [...prev, toast]);

      const duration = options.duration ?? 5000;
      setTimeout(() => {
        dismissToast(id);
      }, duration);
    },
    [dismissToast]
  );

  return { showToast, toasts, dismissToast };
}
