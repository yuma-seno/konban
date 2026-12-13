/**
 * 設定(#135、デザイン designs/130/08-targets-settings の右)。
 *
 * 出すのはアカウント・からだのこと・プロフィール・データ削除だけ。同期や保存先の
 * 設定は、親 Issue で決まっていないので作らない。画面の部品は
 * `src/settings/screens.tsx` が持つ。
 *
 * サインイン・サインアウトも削除も、触るのはデータ層(`src/data/`)だけ。画面は差し替え口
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
import { SettingsScreen, SIGN_OUT_NOTE } from '../settings/screens';
import { Shell } from '../ui/Shell';
import { tabRoute } from '../ui/tabs';

export default function SettingsRoute() {
  const [profiles, setProfiles] = useState<StoredProfile[]>([]);
  const [signedIn, setSignedIn] = useState(false);

  // からだのことの入力状況と人数は、編集から戻るたびに変わる。サインインの状態は
  // ようこそのサインインやサインアウトで変わる。開くたびに読み直す。
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      const data = openAppData();
      listProfiles(data)
        .then((stored) => {
          if (alive) setProfiles(stored);
        })
        .catch(() => {
          if (alive) setProfiles([]);
        });
      data
        .signInStatus()
        .then((status) => {
          if (alive) setSignedIn(status.signedIn);
        })
        .catch(() => {
          if (alive) setSignedIn(false);
        });
      return () => {
        alive = false;
      };
    }, []),
  );

  const signOut = () => {
    Alert.alert('サインアウトしますか?', SIGN_OUT_NOTE, [
      { text: 'やめる', style: 'cancel' },
      {
        text: 'サインアウト',
        style: 'destructive',
        onPress: () => {
          void (async () => {
            try {
              await openAppData().signOut();
              // 端末のデータは消えた(`store.ts` の `signOut`)。未サインインの表示に
              // 戻し、プロフィールの人数も読み直す。
              setSignedIn(false);
              setProfiles(await listProfiles(openAppData()));
            } catch (error: unknown) {
              Alert.alert('サインアウトできません', messageOf(error));
            }
          })();
        },
      },
    ]);
  };

  const signIn = () => {
    void (async () => {
      try {
        const result = await openAppData().signIn();
        if (result.status === 'unavailable') {
          Alert.alert(
            'サインインできません',
            'この端末ではまだ Google サインインを使えません。データは端末の中だけに保存されます。',
          );
        } else if (result.status === 'failed') {
          Alert.alert('サインインできません', messageOf(result.error));
        } else if (result.status === 'signed-in') {
          // 同期先の文書と突き合わさった。アカウント行と人数を読み直す。
          setSignedIn(true);
          setProfiles(await listProfiles(openAppData()));
        }
      } catch (error: unknown) {
        Alert.alert('サインインできません', messageOf(error));
      }
    })();
  };

  const openAccount = () => {
    if (signedIn) signOut();
    else signIn();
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
        signedIn={signedIn}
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
