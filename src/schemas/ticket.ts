/** One status change of a ticket: who, from what to what, and when. */
export interface TicketEvent {
  id: string;
  fromStatus: string;
  toStatus: string;
  createdAt: string;
  /** IANA name of the acting person's time zone. */
  timezone: string;
  source: "PANEL" | "DISCORD" | "SYSTEM";
  /** `null` for automatic changes and deleted accounts. */
  actor: { id: string; displayName: string | null; role?: string } | null;
}

export interface Ticket {
  id: string;
  subject: string;
  status: string;
  priority: string;
  createdAt?: string;
  updatedAt?: string;
  /** Status changes in chronological order; only in the detail response. */
  events?: TicketEvent[];
  [key: string]: unknown;
}

export interface TicketListResponse {
  success: boolean;
  tickets: Ticket[];
  stats?: Record<string, unknown>;
  pagination?: { total: number };
}

export interface TicketDetailResponse {
  success: boolean;
  ticket: Ticket;
}

/** Planned work or an incident at one of the customer's services. */
export interface MaintenanceNotification {
  id: string;
  maintenanceId: string;
  serviceId: string;
  serviceName: string;
  kind: string;
  phase: string;
  impact: string;
  components: string[];
  title: string;
  description: string | null;
  startDate: string;
  /** `null` while the end of an incident is unknown. */
  endDate: string | null;
  updates: Array<{ id: string; kind: string; message: string; createdAt: string }>;
}

export interface KnowledgeBaseArticle {
  id: string;
  title: string;
  slug?: string;
  [key: string]: unknown;
}

export interface KnowledgeBaseResponse {
  success: boolean;
  articles: KnowledgeBaseArticle[];
}
