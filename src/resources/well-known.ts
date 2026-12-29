import { ResourceClient } from "../resource-client.js";
import type { QueryParams } from "../types.js";

/** Generated from apps/backend/app/openapi.generated.json. */
export class WellKnownResource extends ResourceClient {
  /**
   * @generated GET /.well-known/ignite-hoster
   */
  igniteHoster(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/.well-known/ignite-hoster`, query);
  }
}
