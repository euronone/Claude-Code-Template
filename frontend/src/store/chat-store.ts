import { create } from "zustand";
import type { Conversation, Message } from "@/types/chat.types";

interface TypingIndicator {
  userId: string;
  timestamp: number;
}

interface ChatState {
  /** Map of conversationId -> Conversation. */
  conversations: Map<string, Conversation>;
  /** Currently selected conversation. */
  activeConversationId: string | null;
  /** Map of conversationId -> ordered messages. */
  messages: Map<string, Message[]>;
  /** Map of conversationId -> typing user IDs. */
  typingIndicators: Map<string, TypingIndicator[]>;

  setActive: (conversationId: string | null) => void;
  addConversation: (conversation: Conversation) => void;
  updateConversation: (conversationId: string, partial: Partial<Conversation>) => void;
  setConversations: (conversations: Conversation[]) => void;
  addMessage: (conversationId: string, message: Message) => void;
  setMessages: (conversationId: string, messages: Message[]) => void;
  setTyping: (conversationId: string, userId: string, isTyping: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: new Map(),
  activeConversationId: null,
  messages: new Map(),
  typingIndicators: new Map(),

  setActive: (conversationId) => set({ activeConversationId: conversationId }),

  addConversation: (conversation) =>
    set((state) => {
      const next = new Map(state.conversations);
      next.set(conversation.id, conversation);
      return { conversations: next };
    }),

  updateConversation: (conversationId, partial) =>
    set((state) => {
      const existing = state.conversations.get(conversationId);
      if (!existing) return state;
      const next = new Map(state.conversations);
      next.set(conversationId, { ...existing, ...partial });
      return { conversations: next };
    }),

  setConversations: (conversations) =>
    set(() => {
      const map = new Map<string, Conversation>();
      for (const c of conversations) {
        map.set(c.id, c);
      }
      return { conversations: map };
    }),

  addMessage: (conversationId, message) =>
    set((state) => {
      const next = new Map(state.messages);
      const existing = next.get(conversationId) ?? [];
      next.set(conversationId, [...existing, message]);
      return { messages: next };
    }),

  setMessages: (conversationId, messages) =>
    set((state) => {
      const next = new Map(state.messages);
      next.set(conversationId, messages);
      return { messages: next };
    }),

  setTyping: (conversationId, userId, isTyping) =>
    set((state) => {
      const next = new Map(state.typingIndicators);
      const existing = next.get(conversationId) ?? [];

      if (isTyping) {
        const alreadyTyping = existing.some((t) => t.userId === userId);
        if (!alreadyTyping) {
          next.set(conversationId, [...existing, { userId, timestamp: Date.now() }]);
        }
      } else {
        next.set(
          conversationId,
          existing.filter((t) => t.userId !== userId),
        );
      }

      return { typingIndicators: next };
    }),
}));
