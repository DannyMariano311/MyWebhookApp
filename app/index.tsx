import { Link, RelativePathString } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWebhook } from '../src/hooks/useWebhook';
export default function MainScreen() {
  const [text, setText] = useState<string>('');
  const { submitMessage, loading } = useWebhook();
  const handleSend = async () => {
    const result = await submitMessage(text);
    if (result.success) {
      Alert.alert('Respuesta', result.reply ?? 'Mensaje enviado correctamente');
      setText('');
    } else {
      Alert.alert('Error', result.error ?? 'No se pudo enviar el mensaje');
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Mi Webhook App</Text>
          <Link href={'/settings' as RelativePathString}>
            <Text style={styles.settingsLink}>Configurar webhook</Text>
          </Link>
        </View>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Escribe algo..."
          placeholderTextColor="#999"
          multiline
        />
        {loading ? (
          <ActivityIndicator size="large" color="#007AFF" />
        ) : (
          <Button title="Enviar al Webhook" onPress={handleSend} />
        )}
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 24,
    paddingBottom: 32, // un poco más de espacio para la barra del sistema
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  settingsLink: {
    color: '#007AFF',
    fontSize: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
});
