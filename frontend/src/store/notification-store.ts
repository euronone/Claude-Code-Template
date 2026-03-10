import { create } from "zustand";
import type { Notification } from "@/types/notification.types";

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;

  addNotification: (notification: Notification) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  dismiss: (id: string) => void;
  setNotifications: (notifications: Notification[]) => void;
}

function computeUnread(notifications: Notification[]): number {
  return notifications.filter((n) => !n.isRead).length;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,

  addNotification: (notification) =>
    set((state) => {
      const next = [notification, ...state.notifications];
      return { notifications: next, unreadCount: computeUnread(next) };
    }),

  markRead: (id) =>
    set((state) => {
      const next = state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true, readAt: new Date().toISOString() } : n,
      );
      return { notifications: next, unreadCount: computeUnread(next) };
    }),

  markAllRead: () =>
    set((state) => {
      const now = new Date().toISOString();
      const next = state.notifications.map((n) =>
        n.isRead ? n : { ...n, isRead: true, readAt: now },
      );
      return { notifications: next, unreadCount: 0 };
    }),

  dismiss: (id) =>
    set((state) => {
      const next = state.notifications.filter((n) => n.id !== id);
      return { notifications: next, unreadCount: computeUnread(next) };
    }),

  setNotifications: (notifications) =>
    set({ notifications, unreadCount: computeUnread(notifications) }),
}));
