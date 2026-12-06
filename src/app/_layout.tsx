import { Stack } from 'expo-router';
import { useEffect } from 'react';

import { appConfig, recipesUpdateUrl } from '../config';
import { openDatabases, updateInstalledRecipesDb } from '../db';

export default function RootLayout() {
  useEffect(() => {
    // 差分更新は openDatabases() より先に通す(update.ts がその順を前提にしている)。
    // 更新は失敗を投げず結果で返す約束だが、ファイル操作が投げても起動は止めない。
    const manifestUrl = recipesUpdateUrl(appConfig);
    const recipesUpdate = manifestUrl
      ? updateInstalledRecipesDb({ manifestUrl, fetch }).catch((error: unknown) => {
          console.error('レシピDBを更新できませんでした', error);
        })
      : Promise.resolve();

    recipesUpdate
      .then(() => openDatabases())
      .catch((error: unknown) => {
        console.error('データベースを開けませんでした', error);
      });
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
