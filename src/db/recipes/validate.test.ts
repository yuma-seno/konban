import { execFileSync } from 'node:child_process';

import { describe, expect, it } from 'vitest';

// 検証スクリプトは CLI(node scripts/validate-recipes.mjs)として確かめる。
// 生成スクリプトと同じ入口を通すことで、npm run db:validate が落とすものが
// そのままテストで落とされることを担保する。
const repoRoot = new URL('../../..', import.meta.url).pathname;
const brokenDir = new URL('./fixtures/broken', import.meta.url).pathname;
const recipesDir = new URL('../../../recipes', import.meta.url).pathname;

function runValidator(dir: string): { status: number; stdout: string; stderr: string } {
  try {
    const stdout = execFileSync(process.execPath, ['scripts/validate-recipes.mjs', '--dir', dir], {
      cwd: repoRoot,
      encoding: 'utf8',
    });
    return { status: 0, stdout, stderr: '' };
  } catch (error) {
    const thrown = error as { status?: number; stdout?: string; stderr?: string };
    return {
      status: thrown.status ?? 1,
      stdout: String(thrown.stdout ?? ''),
      stderr: String(thrown.stderr ?? ''),
    };
  }
}

describe('validate-recipes', () => {
  it('実データ(recipes/)が検証を通る', () => {
    const result = runValidator(recipesDir);

    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
    // 夕食中心の初回ドラフトが15件以上あること(Issue #6 の受け入れ基準)。
    const count = Number(result.stdout.match(/OK: (\d+) 件/)?.[1]);
    expect(count).toBeGreaterThanOrEqual(15);
    const dinner = Number(result.stdout.match(/dinner (\d+)/)?.[1]);
    expect(dinner).toBeGreaterThanOrEqual(15);
  });

  it('壊した YAML を意図どおり落とす', () => {
    const result = runValidator(brokenDir);

    expect(result.status).not.toBe(0);
    // 各フィクスチャは主に 1 つの破綻を持ち、落ちた理由が読めること。
    // 重複 id のフィクスチャは、id がファイル名と一致しないことも同時に壊れている。
    expect(result.stderr).toContain('name がありません');
    expect(result.stderr).toContain('id がありません');
    expect(result.stderr).toContain('使えないキー: protainG');
    expect(result.stderr).toContain('id は小文字英数字とハイフンにしてください');
    expect(result.stderr).toContain('id はファイル名と揃えてください');
    expect(result.stderr).toContain('mealType は breakfast / lunch / dinner / snack');
    expect(result.stderr).toContain('kcal が PFC(4-4-9 換算)と合いません');
    expect(result.stderr).toContain('の食材「白米」');
    expect(result.stderr).toContain('.g は 0 より大きく 5000 以下');
    expect(result.stderr).toContain('steps は手順 1 つ以上の配列にしてください');
    expect(result.stderr).toContain('prepMin は整数にしてください');
    expect(result.stderr).toContain('id "shared-id" が');
  });
});
