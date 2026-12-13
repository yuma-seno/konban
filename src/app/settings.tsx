/**
 * 設定(#135、デザイン designs/130/08-targets-settings の右)。
 *
 * 出すのはアカウント・からだのこと・プロフィール・データ削除だけ。同期や保存先の
 * 設定は、親 Issue で決まっていないので作らない。画面の部品は
 * `src/settings/screens.tsx` が持つ。
 */
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { currentAccount, signInWithGoogle, signOutOfGoogle, type GoogleAccount } from '../auth/google';
import { openDatabases } from '../db';
import { listProfiles, type StoredProfile } from '../db/app/profiles';
import { clearAppData } from '../db/app/reset';
import { SettingsScreen } from '../settings/screens';
import { Shell } from '../ui/Shell';
import { tabRoute } from '../ui/tabs';

export default function SettingsRoute() {
  const [account, setAccount] = useState<GoogleAccount | null>(currentAccount());
  const [profiles, setProfiles] = useState<StoredProfile[]>([]);

  // からだのことの入力状況と人数は、編集から戻るたびに変わる。開くたびに読み直す。
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      openDatabases()
        .then(async ({ app }) => {
          const stored = await listProfiles(app);
          if (alive) setProfiles(stored);
        })
        .catch(() => {
          if (alive) setProfiles([]);
        });
      return () => {
        alive = false;
      };
    }, []),
  );

  const openAccount = () => {
    // サインアウトの道はまだ作っていない(データ層 #132 待ち)。サインイン済みなら何もしない。
    if (account === null) void signInWithGoogle().then(setAccount);
  };

  const remove = () => {
    Alert.alert('データを削除しますか?', 'アプリのデータと、この端末から消えます。', [
      { text: 'やめる', style: 'cancel' },
      {
        text: '削除する',
        style: 'destructive',
        onPress: () => {
          void (async () => {
            const { app } = await openDatabases();
            await clearAppData(app);
            signOutOfGoogle();
            setAccount(null);
            router.replace('/start');
          })();
        },
      },
    ]);
  };

  const body = profiles[0];
  const bodyReady = body !== undefined && body.sex !== null && body.age !== null;

  return (
    <Shell>
      <SettingsScreen
        account={account}
        profileCount={profiles.length}
        bodyReady={bodyReady}
        onOpenAccount={openAccount}
        onOpenBody={() => router.push({ pathname: '/start', params: { step: 'body' } })}
        onOpenProfiles={() => router.push('/profiles')}
        onSelectTab={(tab) => router.replace(tabRoute(tab))}
        onDelete={remove}
      />
    </Shell>
  );
}
