/**
 * ようこそ・はじめの設定(#135、デザイン designs/130/02-start)。
 *
 * 1. ようこそ → Google でサインイン(`store.signIn()`。この端末ではまだ使えないので、
 *    結果を出して端末の中だけで先に進む)、または下のリンクでアカウントを作らずに
 *    始める(端末の中だけに保存)
 * 2. 何を目指しますか(3択)
 * 3. からだのこと(5つ) → 保存して献立の画面へ
 *
 * アカウントなしでも使えることが App Store の審査条件なので、Google サインインが
 * 主で、アカウントなしの道は小さなリンクに置く。データ層はどちらでも同じように動く。
 *
 * サインインの実装(同意画面)はデータ層の `GoogleAuthProvider` が持つ。この画面が
 * 触るのは `openAppData().signIn()` だけで、差し替え口を知らない。
 *
 * 保存は既存の `saveProfile` / `updateProfile`。プロフィールが既にある人が
 * `?step=body` で開いたときは、設定の「からだのこと」として3だけを出す。
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  listProfiles,
  openAppData,
  saveProfile,
  updateProfile,
  type StoredProfile,
} from '../data';
import {
  DEFAULT_BODY,
  LIMITS,
  inRange,
  targetsFor,
  targetsToSave,
  typedFrom,
  type BodyMode,
  type BodyValues,
} from '../onboarding/body';
import { BodyScreen, GoalScreen, WelcomeScreen } from '../onboarding/screens';
import type { Goal } from '../profile/estimate';
import type { NutritionTargets } from '../solver/types';
import { useRebuild } from '../plan/useRebuild';
import { colors } from '../theme';
import { RebuildingScreen } from '../ui/RebuildingScreen';

type Step = 'welcome' | 'goal' | 'body';

export default function StartRoute() {
  const { step: stepParam } = useLocalSearchParams<{ step?: string }>();
  const [step, setStep] = useState<Step>(stepParam === 'body' ? 'body' : 'welcome');
  const [goal, setGoal] = useState<Goal>('maintain');
  const [values, setValues] = useState<BodyValues>(DEFAULT_BODY);
  const [mode, setMode] = useState<BodyMode>('easy');
  // 身体の値か目的を触ったか。触っていない間は、保存済みの目標をそのまま出す
  // (設定から開いて何も変えずに保存しても、目標が置き換わらない)。
  const [edited, setEdited] = useState(false);
  const [typed, setTyped] = useState<NutritionTargets>(typedFrom(targetsFor(DEFAULT_BODY, 'maintain')));
  const [existing, setExisting] = useState<StoredProfile | null>(null);
  const [busy, setBusy] = useState(false);
  const { progress, rebuild } = useRebuild();
  const [notice, setNotice] = useState<string | null>(null);

  // 既にプロフィールがあるかを読む。無ければようこそから、あれば指定の段から。
  useEffect(() => {
    let alive = true;
    listProfiles(openAppData())
      .then((profiles) => {
        const [profile] = profiles;
        if (!alive) return;
        if (!profile) return;
        setExisting(profile);
        setGoal(profile.goal ?? 'maintain');
        setValues({
          age: profile.age ?? DEFAULT_BODY.age,
          sex: profile.sex ?? DEFAULT_BODY.sex,
          heightCm: profile.heightCm ?? DEFAULT_BODY.heightCm,
          weightKg: profile.weightKg ?? DEFAULT_BODY.weightKg,
          activity: profile.activity ?? DEFAULT_BODY.activity,
        });
        setTyped(typedFrom(profile.targets));
        // ようこそと3択は初回だけ。設定からからだのことを開いたときは3段目だけ出す。
        if (stepParam !== 'body') router.replace('/');
      })
      .catch((error: unknown) => setNotice(messageOf(error)));
    return () => {
      alive = false;
    };
  }, [stepParam]);

  const targets = targetsToSave({
    mode,
    typed,
    derived: targetsFor(values, goal),
    stored: existing?.targets ?? null,
    edited,
  });

  // アカウントを作らずに始める道。サインインも通信も呼ばない。
  const start = () => setStep('goal');

  const signIn = async () => {
    setBusy(true);
    try {
      const result = await openAppData().signIn();
      // 取り消しは利用者の意思なので何も出さない。この端末ではまだ使えないときと、
      // 実装が失敗したときだけ理由を出す — どちらの場合も端末の中だけで先に進める。
      if (result.status === 'unavailable') {
        setNotice('この端末ではまだ Google サインインを使えません。データは端末の中だけに保存して、そのまま続けます。');
      } else if (result.status === 'failed') {
        setNotice(messageOf(result.error));
      }
      setStep('goal');
    } catch (error: unknown) {
      setNotice(messageOf(error));
    } finally {
      setBusy(false);
    }
  };

  const save = async () => {
    const message = check(values, mode, typed);
    if (message !== null) {
      setNotice(message);
      return;
    }

    setBusy(true);
    const targets = targetsToSave({
      mode,
      typed,
      derived: targetsFor(values, goal),
      stored: existing?.targets ?? null,
      edited,
    });
    const input = {
      name: existing?.name ?? 'ゲスト',
      targets,
      // 編集のときは、この画面が聞かない項目をそのまま残す。
      ...(existing === null
        ? {}
        : { avoidTags: existing.avoidTags, ...(existing.maxPrepMin === null ? {} : { maxPrepMin: existing.maxPrepMin }) }),
      sex: values.sex,
      age: values.age,
      goal,
      heightCm: values.heightCm,
      weightKg: values.weightKg,
      activity: values.activity,
    };

    try {
      const data = openAppData();
      let savedId: string;
      if (existing === null) {
        savedId = await saveProfile(data, input);
      } else {
        await updateProfile(data, existing.id, input);
        savedId = existing.id;
      }
      // 目標や体の情報が変わったので、この人の献立を組み直す。
      await rebuild(savedId);
      // 初回設定はそのまま献立の画面へ。設定から開いたときは設定に戻す。
      if (stepParam === 'body') router.back();
      else router.replace('/');
    } catch (error: unknown) {
      setNotice(messageOf(error));
      setBusy(false);
    }
  };

  if (progress !== null) return <RebuildingScreen done={progress.done} total={progress.total} />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.inner}>
        {step === 'welcome' && (
          <WelcomeScreen onStart={start} onContinue={signIn} busy={busy} />
        )}
        {step === 'goal' && (
          <GoalScreen
            goal={goal}
            onChangeGoal={setGoal}
            onNext={() => setStep('body')}
            onBack={() => setStep('welcome')}
            notice={notice}
          />
        )}
        {step === 'body' && (
          <BodyScreen
            values={values}
            goal={goal}
            mode={mode}
            typed={typed}
            targets={targets}
            onChangeValues={(next) => {
              setEdited(true);
              setValues(next);
            }}
            onChangeGoal={(next) => {
              setEdited(true);
              setGoal(next);
            }}
            onChangeMode={setMode}
            onChangeTyped={setTyped}
            onSave={save}
            onBack={() => (existing === null ? setStep('goal') : router.back())}
            busy={busy}
            notice={notice}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

/** 保存前の確認。問題があればその理由を返す。 */
function check(values: BodyValues, mode: BodyMode, typed: NutritionTargets): string | null {
  if (mode === 'numbers') {
    if (typed.kcal <= 0 || typed.proteinG < 0 || typed.fatG < 0 || typed.carbsG < 0) {
      return '目標の数値を入れてください。';
    }
    return null;
  }
  if (!inRange('age', values.age)) {
    return `年齢は ${LIMITS.age.min}〜${LIMITS.age.max} 歳で入れてください。`;
  }
  if (!inRange('heightCm', values.heightCm)) {
    return `身長は ${LIMITS.heightCm.min}〜${LIMITS.heightCm.max} cm で入れてください。`;
  }
  if (!inRange('weightKg', values.weightKg)) {
    return `体重は ${LIMITS.weightKg.min}〜${LIMITS.weightKg.max} kg で入れてください。`;
  }
  return null;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1 },
});
