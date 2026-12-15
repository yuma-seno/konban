/**
 * 起動できなかったときの全画面(#198)。
 *
 * 白い画面の代わりに、何が起きたか(理由)と、もう一度試す手段だけを出す。根の
 * `_layout.tsx` が2か所で使う。画面が描画中に投げたとき(expo-router の画面境界)と、
 * 起動時に DB を開けなかったとき。
 *
 * ここは「何も分からないまま進めない」画面なので、押せるものは再試行だけにする。
 */
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

export interface FailureScreenProps {
  /** 投げられた値。`Error` とは限らない(投げたものがそのまま渡ってくる)。 */
  error: unknown;
  /** もう一度試す。expo-router の画面境界が渡す `retry` をそのまま呼ぶ。 */
  retry: () => Promise<void>;
  /** 何ができなかったか。既定は画面の描画。 */
  title?: string;
}

export function FailureScreen({ error, retry, title = '画面を表示できませんでした' }: FailureScreenProps) {
  const [busy, setBusy] = useState(false);

  const again = () => {
    if (busy) return;
    setBusy(true);
    // 再試行が投げても画面は残す。次に描き直したときにまた理由が出る。
    void retry()
      .catch(() => undefined)
      .finally(() => setBusy(false));
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.reason}>{reasonOf(error)}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: busy }}
        disabled={busy}
        onPress={again}
        style={({ pressed }) => [styles.button, (pressed || busy) && styles.buttonPressed]}
      >
        <Text style={styles.buttonLabel}>{busy ? 'もう一度試しています' : '再試行'}</Text>
      </Pressable>
      <Text style={styles.hint}>何度も続くときは、アプリを閉じて開き直してください。</Text>
    </View>
  );
}

/**
 * 理由の文字。空のままにしない — 空の枠は白い画面と同じで、何も伝わらない。
 * `Error` でないものが投げられることもあるので、文字にしてから見せる。
 */
function reasonOf(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.trim() === '' ? '理由は分かりませんでした。' : message;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  reason: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    color: colors.notice,
  },
  button: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonLabel: {
    fontSize: typography.size.body,
    lineHeight: typography.lineHeight.body,
    fontWeight: typography.weight.semibold,
    color: colors.surface,
  },
  hint: {
    fontSize: typography.size.caption,
    lineHeight: typography.lineHeight.caption,
    color: colors.quiet,
  },
});
