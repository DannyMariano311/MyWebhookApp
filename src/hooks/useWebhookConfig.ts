import { useEffect, useState } from 'react';
import { getWebhookConfig, saveWebhookConfig } from '../services/configService';
import type { WebhookConfig } from '../types';

interface UseWebhookConfigState {
  config: WebhookConfig;
  loading: boolean;
  saving: boolean;
  error?: string;
  load: () => Promise<void>;
  save: (config: WebhookConfig) => Promise<boolean>;
}

const EMPTY_CONFIG: WebhookConfig = {
  webhookUrl: '',
  secretKey: '',
};

export function useWebhookConfig(autoLoad: boolean = true): UseWebhookConfigState {
  const [config, setConfig] = useState<WebhookConfig>(EMPTY_CONFIG);
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | undefined>(undefined);

  const load = async () => {
    setLoading(true);
    setError(undefined);
    const result = await getWebhookConfig();
    setLoading(false);

    if (!result.success || !result.data) {
      setError(result.error ?? 'No se pudo cargar la configuración');
      return;
    }

    setConfig(result.data);
  };

  const save = async (newConfig: WebhookConfig): Promise<boolean> => {
    if (!newConfig.webhookUrl.trim() || !newConfig.secretKey.trim()) {
      setError('La URL y la secretKey son obligatorias');
      return false;
    }

    setSaving(true);
    setError(undefined);
    const result = await saveWebhookConfig(newConfig);
    setSaving(false);

    if (!result.success || !result.data) {
      setError(result.error ?? 'No se pudo guardar la configuración');
      return false;
    }

    setConfig(result.data);
    return true;
  };

  useEffect(() => {
    if (autoLoad) {
      void load();
    }
  }, [autoLoad]);

  return { config, loading, saving, error, load, save };
}

