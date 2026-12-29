import { ResourceClient } from "../resource-client.js";
import type { QueryParams } from "../types.js";

/** Generated from apps/backend/app/openapi.generated.json. */
export class GameNodesResource extends ResourceClient {
  /**
   * @generated GET /game-nodes
   */
  list(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/game-nodes`, query);
  }

  /**
   * @generated POST /game-nodes
   */
  create(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/game-nodes`, body);
  }

  /**
   * @generated DELETE /game-nodes/[id]
   */
  remove(id: string, query?: QueryParams, body?: Record<string, unknown>) {
    return this.del<Record<string, unknown>>(`/game-nodes/${encodeURIComponent(id)}`, query, body);
  }

  /**
   * @generated POST /game-nodes/[id]/servers
   */
  servers(id: string, body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/game-nodes/${encodeURIComponent(id)}/servers`, body);
  }

  /**
   * @generated DELETE /game-nodes/[id]/servers/[serverId]
   */
  deleteServers(id: string, serverId: string, query?: QueryParams, body?: Record<string, unknown>) {
    return this.del<Record<string, unknown>>(`/game-nodes/${encodeURIComponent(id)}/servers/${encodeURIComponent(serverId)}`, query, body);
  }

  /**
   * @generated POST /game-nodes/[id]/setup
   */
  setup(id: string, body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/game-nodes/${encodeURIComponent(id)}/setup`, body);
  }

  /**
   * @generated GET /game-nodes/agent/[action]
   */
  agent(action: string, query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/game-nodes/agent/${encodeURIComponent(action)}`, query);
  }

  /**
   * @generated POST /game-nodes/agent/[action]
   */
  postAgent(action: string, body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/game-nodes/agent/${encodeURIComponent(action)}`, body);
  }

  /**
   * @generated POST /game-nodes/password
   */
  password(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/game-nodes/password`, body);
  }

  /**
   * @generated GET /game-nodes/templates
   */
  templates(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/game-nodes/templates`, query);
  }
}
