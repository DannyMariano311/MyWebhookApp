import React, { useState, useEffect } from 'react';
import { ActivityIndicator, Alert, Button, StyleSheet, TextInput, View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useWebhookConfig } from '../src/hooks/useWebhookConfig';

export default function SettingsScreen() {
  const router = useRouter();
  const { config, loading, saving, error, save } = useWebhookConfig(true);
  const [webhookUrl, setWebhookUrl] = useState(config.webhookUrl);
  const [secretKey, setSecretKey] = useState(config.secretKey);

  useEffect(() => {
    setWebhookUrl(config.webhookUrl);
    setSecretKey(config.secretKey);
  }, [config]);

  const handleSave = async () => {
    const ok = await save({ webhookUrl, secretKey });
    if (ok) {
      Alert.alert('Éxito', 'Configuración guardada correctamente', [
        { text: 'Ir a enviar mensaje', onPress: () => router.push('/') },
        { text: 'Cerrar' },
      ]);
    } else if (error) {
      Alert.alert('Error', error);
    }
  };

  return (
    <View style={styles.container}>
      {(loading || saving) && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}

      <Text style={styles.label}>URL del Webhook</Text>
      <TextInput
        style={styles.input}
        value={webhookUrl}
        onChangeText={setWebhookUrl}
        placeholder="https://..."
        autoCapitalize="none"
        keyboardType="url"
      />

      <Text style={styles.label}>Secret Key</Text>
      <TextInput
        style={styles.input}
        value={secretKey}
        onChangeText={setSecretKey}
        placeholder="Clave secreta"
        autoCapitalize="none"
        secureTextEntry
      />

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      <View style={styles.buttonRow}>
        <Button title="Guardar" onPress={handleSave} />
      </View>

      <View style={styles.footer}>
        <Button title="Ir a enviar mensaje" onPress={() => router.push('/')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: '#333',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  errorText: {
    color: 'red',
    marginBottom: 12,
  },
  buttonRow: {
    marginTop: 8,
  },
  footer: {
    marginTop: 24,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
    zIndex: 1,
  },
});

