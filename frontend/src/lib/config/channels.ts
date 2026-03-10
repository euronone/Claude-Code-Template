import type { Channel } from "@/lib/utils/constants";

interface ChannelConfig {
  /** Machine-readable channel key. */
  key: Channel;
  /** Human-readable display label. */
  label: string;
  /** Lucide icon name to render for this channel. */
  icon: string;
  /** Tailwind color class for badges and indicators. */
  color: string;
  /** Tailwind background color class. */
  bgColor: string;
  /** Whether this channel supports real-time messaging. */
  supportsRealtime: boolean;
}

export const CHANNEL_CONFIG: Record<Channel, ChannelConfig> = {
  email: {
    key: "email",
    label: "Email",
    icon: "Mail",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    supportsRealtime: false,
  },
  chat: {
    key: "chat",
    label: "Live Chat",
    icon: "MessageSquare",
    color: "text-green-600",
    bgColor: "bg-green-50",
    supportsRealtime: true,
  },
  phone: {
    key: "phone",
    label: "Phone",
    icon: "Phone",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    supportsRealtime: true,
  },
  sms: {
    key: "sms",
    label: "SMS",
    icon: "Smartphone",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    supportsRealtime: false,
  },
  social: {
    key: "social",
    label: "Social Media",
    icon: "Share2",
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    supportsRealtime: false,
  },
  web_form: {
    key: "web_form",
    label: "Web Form",
    icon: "FileText",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    supportsRealtime: false,
  },
} as const;

/**
 * Returns the channel configuration for a given channel key.
 */
export function getChannelConfig(channel: Channel): ChannelConfig {
  return CHANNEL_CONFIG[channel];
}
