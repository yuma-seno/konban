/**
 * アプリの根(#198)。
 *
 * 描画中に投げた画面は、境界が無いと画面ごと消えて白くなる(本番ビルドには LogBox も無い)。
 * ここで2つの失敗を受け止め、白い画面の代わりに理由と再試行を出す。
 *
 * - 画面が投げたとき: `unstable_screenErrorBoundary` を `Stack` に渡す。expo-router は
 *   これを各画面の境界にする(`node_modules/expo-router/build/useScreens.js` が
 *   `ScreenErrorBoundaryContext` を読み、画面ごとに `Try` で包む)。
 * - 起動時に DB を開けなかったとき: レシピが無いと献立も買い物も出せない。ようこそ画面と
 *   設定だけは動くが、使える画面と使えない画面が混ざるより、理由と再試行の1枚で止める。
 *
 * このファイル自身の評価中に投げた場合と、最初の描画まではここへ来ない。そこは
 * `index.js` の入口ガード(#204)が React の根の直下で受け止める。
 */
import { Stack } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

import { openDatabases } from '../db';
import { FailureScreen } from '../ui/FailureScreen';

export default function RootLayout() {
  const [dbError, setDbError] = useState<unknown>(null);

  /** 開けなかった理由を覚える。画面には message しか出ないので、スタックはログに残す。 */
  const remember = useCallback((error: unknown) => {
    console.error('データベースを開けませんでした', error);
    setDbError(error);
  }, []);

  const open = useCallback(async () => {
    try {
      // レシピDBの差分更新は openDatabases() の中で済ませる(開く側が順を決める)。
      await openDatabases();
      setDbError(null);
    } catch (error) {
      remember(error);
    }
  }, [remember]);

  useEffect(() => {
    // 開けなかった Promise は openDatabases() が覚えないので、次は open() で開き直せる。
    void openDatabases().then(() => undefined, remember);
  }, [remember]);

  if (dbError !== null) {
    return <FailureScreen error={dbError} retry={open} title="食材のデータを開けませんでした" />;
  }

  return (
    // FailureScreen は expo-router が境界に渡す props(`error` と `retry`)をそのまま受ける。
    <Stack screenOptions={{ headerShown: false }} unstable_screenErrorBoundary={FailureScreen} />
  );
}
