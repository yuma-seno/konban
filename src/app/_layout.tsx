import { Stack } from 'expo-router';
import { useEffect } from 'react';

import { openDatabases } from '../db';

export default function RootLayout() {
  useEffect(() => {
    openDatabases().catch((error: unknown) => {
      console.error('データベースを開けませんでした', error);
    });
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
