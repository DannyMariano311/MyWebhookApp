export interface WebhookResponse {
  success: boolean;
  error?: string;
  /**
   * Respuesta opcional que devuelve el webhook/backend
   */
  reply?: string;
}

export interface WebhookPayload {
  content: string;
  timestamp: string;
}

export interface WebhookConfig {
  webhookUrl: string;
  secretKey: string;
}

export interface ApiResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}