import * as SecureStore from 'expo-secure-store';
import { ApiResult, WebhookConfig } from '../types';

const STORAGE_KEY = 'webhook_config_v1';

const EMPTY_CONFIG: WebhookConfig = {
  webhookUrl: '',
  secretKey: '',
};

export async function getWebhookConfig(): Promise<ApiResult<WebhookConfig>> {
  try {
    const raw = await SecureStore.getItemAsync(STORAGE_KEY);
    if (!raw) {
      return { success: true, data: EMPTY_CONFIG };
    }

    const parsed = JSON.parse(raw) as Partial<WebhookConfig>;
    return {
      success: true,
      data: {
        webhookUrl: parsed.webhookUrl ?? '',
        secretKey: parsed.secretKey ?? '',
      },
    };
  } catch {
    return { success: false, error: 'No se pudo leer la configuración local' };
  }
}

export async function saveWebhookConfig(config: WebhookConfig): Promise<ApiResult<WebhookConfig>> {
  try {
    await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(config));
    return { success: true, data: config };
  } catch (error) {
    console.error('Error al guardar la configuración:', error);
    return { success: false, error: 'No se pudo guardar la configuración local' };
  }
}

