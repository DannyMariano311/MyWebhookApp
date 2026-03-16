import { ApiResult, WebhookPayload, WebhookResponse } from '../types';
import { getWebhookConfig } from './configService';

const DEFAULT_REPLY = 'Mensaje enviado correctamente.';
const TIMEOUT_MS = 8000;

function buildHeaders(secretKey: string): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    // Make.com suele usar este header para API keys (si el tuyo usa otro, lo cambiamos)
    'x-make-apikey': secretKey,
  };
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export const sendDataToWebhook = async (message: string): Promise<ApiResult<WebhookResponse>> => {
  const cfgResult = await getWebhookConfig();
  if (!cfgResult.success || !cfgResult.data) {
    return { success: false, error: cfgResult.error ?? 'No se pudo leer la configuración' };
  }

  const { webhookUrl, secretKey } = cfgResult.data;
  if (!webhookUrl.trim()) {
    return { success: false, error: 'Configura la URL del webhook en Ajustes' };
  }
  if (!secretKey.trim()) {
    return { success: false, error: 'Configura la secretKey en Ajustes' };
  }

  const payload: WebhookPayload = {
    content: message,
    timestamp: new Date().toISOString(),
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: buildHeaders(secretKey),
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      return { success: false, error: `Error ${response.status}` };
    }

    // Puede devolver JSON, texto, o nada. Intentamos leer y extraer un "reply" si viene.
    const rawText = await response.text().catch(() => '');
    if (!rawText) {
      return { success: true, data: { success: true, reply: DEFAULT_REPLY } };
    }

    const asJson = safeJsonParse(rawText) as { reply?: string; message?: string } | undefined;
    const reply = asJson?.reply ?? asJson?.message ?? rawText;
    return { success: true, data: { success: true, reply } };
  } catch (err) {
    // Si no respondió (timeout/abort), devolvemos predeterminada como pediste.
    if (err instanceof Error && err.name === 'AbortError') {
      return { success: true, data: { success: true, reply: DEFAULT_REPLY } };
    }
    return { success: false, error: err instanceof Error ? err.message : 'Error desconocido' };
  } finally {
    clearTimeout(timeout);
  }
};