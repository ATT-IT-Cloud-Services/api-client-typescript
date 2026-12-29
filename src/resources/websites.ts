import { ResourceClient } from "../resource-client.js";
import type { QueryParams } from "../types.js";

/** Generated from apps/backend/app/openapi.generated.json. */
export class WebsitesResource extends ResourceClient {
  /**
   * @generated GET /websites
   */
  list(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites`, query);
  }

  /**
   * @generated POST /websites
   */
  create(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/websites`, body);
  }

  /**
   * @generated GET /websites/[id]
   */
  find(id: string, query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/${encodeURIComponent(id)}`, query);
  }

  /**
   * @generated POST /websites/[id]/publish
   */
  publish(id: string, body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/websites/${encodeURIComponent(id)}/publish`, body);
  }

  /**
   * @generated DELETE /websites/ai-credentials
   */
  deleteAiCredentials(query?: QueryParams, body?: Record<string, unknown>) {
    return this.del<Record<string, unknown>>(`/websites/ai-credentials`, query, body);
  }

  /**
   * @generated GET /websites/ai-credentials
   */
  aiCredentials(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/ai-credentials`, query);
  }

  /**
   * @generated POST /websites/ai-credentials
   */
  postAiCredentials(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/websites/ai-credentials`, body);
  }

  /**
   * @generated GET /websites/ai-credentials/model
   */
  aiCredentialsModel(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/ai-credentials/model`, query);
  }

  /**
   * @generated POST /websites/ai-credentials/model
   */
  postAiCredentialsModel(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/websites/ai-credentials/model`, body);
  }

  /**
   * @generated DELETE /websites/ai-credentials/models
   */
  deleteAiCredentialsModels(query?: QueryParams, body?: Record<string, unknown>) {
    return this.del<Record<string, unknown>>(`/websites/ai-credentials/models`, query, body);
  }

  /**
   * @generated GET /websites/ai-credentials/models
   */
  aiCredentialsModels(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/ai-credentials/models`, query);
  }

  /**
   * @generated GET /websites/ai-credentials/oauth
   */
  aiCredentialsOauth(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/ai-credentials/oauth`, query);
  }

  /**
   * @generated GET /websites/ai-credentials/oauth/callback
   */
  aiCredentialsOauthCallback(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/ai-credentials/oauth/callback`, query);
  }

  /**
   * @generated DELETE /websites/attachments
   */
  deleteAttachments(query?: QueryParams, body?: Record<string, unknown>) {
    return this.del<Record<string, unknown>>(`/websites/attachments`, query, body);
  }

  /**
   * @generated GET /websites/attachments
   */
  attachments(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/attachments`, query);
  }

  /**
   * @generated POST /websites/attachments
   */
  postAttachments(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/websites/attachments`, body);
  }

  /**
   * @generated DELETE /websites/databases
   */
  deleteDatabases(query?: QueryParams, body?: Record<string, unknown>) {
    return this.del<Record<string, unknown>>(`/websites/databases`, query, body);
  }

  /**
   * @generated GET /websites/databases
   */
  databases(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/databases`, query);
  }

  /**
   * @generated POST /websites/databases
   */
  postDatabases(body?: Record<string, unknown>) {
    return this.post<Record<string, unknown>>(`/websites/databases`, body);
  }

  /**
   * @generated GET /websites/fonts
   */
  fonts(query?: QueryParams) {
    return this.get<Record<string, unknown>>(`/websites/fonts`, query);
  }
}
