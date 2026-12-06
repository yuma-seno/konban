import { Stack } from 'expo-router';
import { useEffect } from 'react';

import { openDatabases } from '../db';

export default function RootLayout() {
  useEffect(() => {
    // レシピDBの差分更新は openDatabases() の中で済ませる(開く側が順を決める)。
    openDatabases().catch((error: unknown) => {
      console.error('データベースを開けませんでした', error);
    });
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
