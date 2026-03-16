import { useState } from 'react';
import { sendDataToWebhook } from '../services/webhookService';
import type { WebhookResponse } from '../types';

const DEFAULT_REPLY = 'Mensaje enviado correctamente.';

export const useWebhook = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const submitMessage = async (message: string): Promise<WebhookResponse> => {
    if (!message.trim()) {
      return { success: false, error: 'El mensaje está vacío' };
    }

    setLoading(true);
    try {
      const result = await sendDataToWebhook(message);

      if (!result.success || !result.data) {
        return {
          success: false,
          error: result.error ?? 'No se pudo enviar el mensaje',
        };
      }

      const reply = result.data.reply || DEFAULT_REPLY;
      return { ...result.data, reply };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Error desconocido',
      };
    } finally {
      setLoading(false);
    }
  };

  return { submitMessage, loading };
};