/** Analytics, metrics, and reporting types. */

import type { UUID, Timestamp } from "./common.types";
import type { Channel } from "./chat.types";

/** Single data point in a time series. */
export type TimeSeriesPoint = {
  timestamp: Timestamp;
  value: number;
};

/** Dashboard metric card data. */
export type MetricCard = {
  label: string;
  value: number;
  previousValue: number | null;
  changePercent: number | null;
  unit: string | null;
  trend: "up" | "down" | "flat";
};

/** Per-agent performance metrics. */
export type AgentMetrics = {
  agentId: UUID;
  agentName: string;
  conversationsHandled: number;
  averageResponseTimeSeconds: number;
  averageResolutionTimeSeconds: number;
  csatScore: number | null;
  firstContactResolutionRate: number;
  activeConversations: number;
  period: {
    from: Timestamp;
    to: Timestamp;
  };
};

/** Metrics broken down by communication channel. */
export type ChannelMetrics = {
  channel: Channel;
  conversationCount: number;
  averageWaitTimeSeconds: number;
  averageHandleTimeSeconds: number;
  abandonmentRate: number;
  csatScore: number | null;
};

/** SLA compliance metrics. */
export type SLAMetrics = {
  totalTickets: number;
  withinSLA: number;
  breached: number;
  complianceRate: number;
  averageFirstResponseMinutes: number;
  averageResolutionMinutes: number;
  period: {
    from: Timestamp;
    to: Timestamp;
  };
};
