const appJson = require('./app.json');

module.exports = {
  ...appJson.expo,
  android: {
    ...(appJson.expo.android ?? {}),
    package: 'com.mariano311.miwebhookapp',
  },
  extra: {
    ...(appJson.expo.extra ?? {}),
    // Nota: No usamos .env. La configuración del webhook se guarda localmente con AsyncStorage.
    eas: {
      projectId: '1679971b-d181-49c8-82fa-1c44acc0aa1a',
    },
  },
};
