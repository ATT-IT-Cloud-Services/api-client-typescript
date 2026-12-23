export interface AuditLogEntry {
  id: string;
  action: string;
  createdAt: string;
  [key: string]: unknown;
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  lastUsedAt?: string | null;
  permissions?: string[];
  /** API area scopes; null/empty means unrestricted. */
  scopes?: string[] | null;
  /** Allowed IP addresses / CIDR ranges; null/empty means any IP. */
  ipAllowlist?: string[] | null;
  [key: string]: unknown;
}

export interface ApiKeyInfoCredential {
  kind: string;
  id: string | null;
  name: string | null;
  keyPrefix?: string | null;
  permissions: string[];
  scopes: string[] | null;
  ipRestricted: boolean;
  expiresAt: string | null;
}

export interface ApiKeyInfoResponse {
  success: boolean;
  credential: ApiKeyInfoCredential;
}

export interface SupportPinResponse {
  success?: boolean;
  pin: string | null;
  expiresAt: string | null;
}

export interface McpRequestingIp {
  ip: string;
  firstSeenAt: string;
  lastSeenAt: string;
  hitCount: number;
  [key: string]: unknown;
}

export interface McpCredential {
  id: string;
  name: string;
  tokenPrefix: string;
  scopes: string[];
  lastUsedAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  requestCount: number;
  requestingIps: McpRequestingIp[];
  ipCount: number;
  /** Only present in the create response — shown once. */
  token?: string;
  [key: string]: unknown;
}
