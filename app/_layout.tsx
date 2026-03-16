import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Enviar mensaje' }}
      />
      <Stack.Screen
        name="settings"
        options={{ title: 'Configurar webhook' }}
      />
    </Stack>
  );
}

