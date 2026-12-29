import { ResourceClient } from "../resource-client.js";
import type { QueryParams } from "../types.js";

/** Generated from apps/backend/app/openapi.generated.json. */
export class WireguardResource extends ResourceClient {
  /**
   * @generated GET /wireguard/agent/[action]
   */
  agent(action: string, query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/wireguard/agent/${encodeURIComponent(action)}`, query);
  }

  /**
   * @generated POST /wireguard/agent/[action]
   */
  postAgent(action: string, body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/wireguard/agent/${encodeURIComponent(action)}`, body);
  }
}
