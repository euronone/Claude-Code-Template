/** System monitoring, health checks, and alerting types. */

import type { UUID, Timestamp } from "./common.types";

/** Service operational status. */
export enum ServiceStatus {
  HEALTHY = "healthy",
  DEGRADED = "degraded",
  DOWN = "down",
  MAINTENANCE = "maintenance",
}

/** Alert severity levels. */
export enum AlertSeverity {
  INFO = "info",
  WARNING = "warning",
  ERROR = "error",
  CRITICAL = "critical",
}

/** Service health status. */
export type ServiceHealth = {
  id: UUID;
  serviceName: string;
  status: ServiceStatus;
  latencyMs: number | null;
  uptimePercent: number;
  lastCheckedAt: Timestamp;
  details: string | null;
};

/** Queue depth and throughput metric. */
export type QueueMetric = {
  queueName: string;
  depth: number;
  enqueueRate: number;
  dequeueRate: number;
  oldestMessageAge: number | null;
  timestamp: Timestamp;
};

/** Alert rule definition. */
export type AlertRule = {
  id: UUID;
  name: string;
  description: string | null;
  metric: string;
  condition: "gt" | "lt" | "eq" | "gte" | "lte";
  threshold: number;
  severity: AlertSeverity;
  notifyChannels: string[];
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

/** Historical alert event. */
export type AlertHistory = {
  id: UUID;
  ruleId: UUID;
  ruleName: string;
  severity: AlertSeverity;
  message: string;
  metricValue: number;
  acknowledgedById: UUID | null;
  acknowledgedAt: Timestamp | null;
  resolvedAt: Timestamp | null;
  triggeredAt: Timestamp;
};
