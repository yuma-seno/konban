/**
 * プロフィール(画面 07 の右)。家族ぶんの一覧から、献立を組む相手を選ぶ。
 *
 * 選んだ1人は文書の `Member.active` に残るので、献立画面はその人の献立を開く。追加と
 * 編集は `profile/index.tsx`(入力の画面)に任せ、ここは選ぶことだけを持つ。
 */
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  listProfiles,
  loadActiveProfile,
  openAppData,
  setActiveProfile,
  type StoredProfile,
} from '../data';
import { ProfileListScreen } from '../screens/profile/ProfileListScreen';
import { useRebuild } from '../plan/useRebuild';
import { colors } from '../theme';
import { RebuildingScreen } from '../ui/RebuildingScreen';
import { Notice } from '../ui/Shell';

export default function ProfilesRoute() {
  const [profiles, setProfiles] = useState<StoredProfile[] | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  /** 読み込みに失敗した理由。空の一覧を出すと、消えたように見える。 */
  const [failure, setFailure] = useState<string | null>(null);
  const { progress, rebuild } = useRebuild();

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
        if (alive) {
          setFailure('プロフィールを読み込めませんでした。もう一度開き直してください。');
          setProfiles([]);
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  if (progress !== null) return <RebuildingScreen done={progress.done} total={progress.total} />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="auto" />
      {profiles === null ? (
        <Notice text="プロフィールを読み込んでいます" busy />
      ) : failure !== null ? (
        <Notice text={failure} />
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
          onRebuild={() => {
            void rebuildActive();
          }}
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

  /** 献立を組み直し、終わったらホームへ戻る。失敗したら一覧に理由を残す。 */
  async function rebuildActive() {
    if (activeId === null) {
      router.dismissTo('/');
      return;
    }
    try {
      await rebuild(activeId);
      router.dismissTo('/');
    } catch (error) {
      console.error('献立を組み直せませんでした', error);
      setFailure('献立を組み直せませんでした。もう一度試してください。');
    }
  }

  async function select(id: string) {
    const data = openAppData();
    await setActiveProfile(data, id);
    setProfiles(await listProfiles(data));
    setActiveId(id);
  }
}

/** 一覧と、いま献立を組んでいる1人。誰も選んでいなければ先頭(`loadActiveProfile`)。 */
async function read(): Promise<{ profiles: StoredProfile[]; activeId: string | null }> {
  const data = openAppData();
  const [profiles, active] = await Promise.all([listProfiles(data), loadActiveProfile(data)]);
  return { profiles, activeId: active?.id ?? null };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
