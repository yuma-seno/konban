/**
 * プロフィール(画面 07 の右)。家族ぶんの一覧から、献立を組む相手を選ぶ。
 *
 * 選んだ1人は app.db の `active` に残るので、献立画面はその人の献立を開く。追加と
 * 編集は `profile/index.tsx`(入力の画面)に任せ、ここは選ぶことだけを持つ。
 */
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { openDatabases } from '../db';
import {
  listProfiles,
  loadActiveProfile,
  setActiveProfile,
  type StoredProfile,
} from '../db/app/profiles';
import { ProfileListScreen } from '../screens/profile/ProfileListScreen';
import { colors, spacing } from '../theme';

export default function ProfilesRoute() {
  const [profiles, setProfiles] = useState<StoredProfile[] | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    read()
      .then((saved) => {
        if (!alive) return;
        setProfiles(saved.profiles);
        setActiveId(saved.activeId);
      })
      .catch((error: unknown) => {
        console.error('プロフィールを読み込めませんでした', error);
        if (alive) setProfiles([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="auto" />
      {profiles === null ? (
        <ActivityIndicator style={styles.loading} color={colors.accent} />
      ) : (
        <ProfileListScreen
          profiles={profiles.map((profile) => ({
            id: profile.id,
            name: profile.name,
            kcal: profile.targets.kcal,
            proteinG: profile.targets.proteinG,
            fatG: profile.targets.fatG,
            carbsG: profile.targets.carbsG,
            avoidTags: profile.avoidTags,
            active: profile.id === activeId,
          }))}
          onSelect={(id) => {
            void select(id);
          }}
          onAdd={() => router.push('/profile?new=1')}
          onEdit={() =>
            router.push(activeId === null ? '/profile' : `/profile?id=${activeId}`)
          }
          onRebuild={() => router.replace('/')}
          onBack={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace('/');
            }
          }}
        />
      )}
    </SafeAreaView>
  );

  async function select(id: number) {
    const { app } = await openDatabases();
    await setActiveProfile(app, id);
    setProfiles(await listProfiles(app));
    setActiveId(id);
  }
}

/** 一覧と、いま献立を組んでいる1人。誰も選んでいなければ先頭(`loadActiveProfile`)。 */
async function read(): Promise<{ profiles: StoredProfile[]; activeId: number | null }> {
  const { app } = await openDatabases();
  const [profiles, active] = await Promise.all([listProfiles(app), loadActiveProfile(app)]);
  return { profiles, activeId: active?.id ?? null };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loading: {
    marginTop: spacing.xxl,
  },
});
