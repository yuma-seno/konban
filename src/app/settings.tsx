/**
 * 設定(#135、デザイン designs/130/08-targets-settings の右)。
 *
 * 出すのはアカウント・からだのこと・プロフィール・データ削除だけ。同期や保存先の
 * 設定は、親 Issue で決まっていないので作らない。画面の部品は
 * `src/settings/screens.tsx` が持つ。
 *
 * サインインも削除も、触るのはデータ層(`src/data/`)だけ。画面は差し替え口
 * (`GoogleAuthProvider`)を知らない。
 */
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import {
  clearMigrationMark,
  deleteEverything,
  listProfiles,
  openAppData,
  type StoredProfile,
} from '../data';
import { openDatabases } from '../db';
import { clearAppData } from '../db/app/reset';
import { SettingsScreen } from '../settings/screens';
import { Shell } from '../ui/Shell';
import { tabRoute } from '../ui/tabs';

export default function SettingsRoute() {
  const [profiles, setProfiles] = useState<StoredProfile[]>([]);

  // からだのことの入力状況と人数は、編集から戻るたびに変わる。開くたびに読み直す。
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      listProfiles(openAppData())
        .then((stored) => {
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
    void openAppData()
      .signIn()
      .then((result) => {
        if (result.status === 'unavailable') {
          Alert.alert(
            'サインインできません',
            'この端末ではまだ Google サインインを使えません。データは端末の中だけに保存されます。',
          );
        } else if (result.status === 'failed') {
          Alert.alert('サインインできません', messageOf(result.error));
        }
      })
      .catch((error: unknown) => Alert.alert('サインインできません', messageOf(error)));
  };

  const remove = () => {
    Alert.alert('データを削除しますか?', 'アプリのデータと、この端末から消えます。', [
      { text: 'やめる', style: 'cancel' },
      {
        text: '削除する',
        style: 'destructive',
        onPress: () => {
          void (async () => {
            try {
              // 同期先を消せたときだけ、端末に残る app.db の行と移行済みの印を消す
              // (`src/data/reset.ts`)。
              const result = await deleteEverything(openAppData(), {
                clearAppDbRows: async () => {
                  const { app } = await openDatabases();
                  await clearAppData(app);
                },
                clearMigrationMark,
              });
              if (result.status !== 'deleted') {
                Alert.alert(
                  '削除できませんでした',
                  '同期先のデータを消せませんでした。通信できるときに、もう一度お試しください。',
                );
                return;
              }
              router.replace('/start');
            } catch (error: unknown) {
              Alert.alert('削除できませんでした', messageOf(error));
            }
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

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
