/**
 * 起動から今日のホームまでの e2e(親 Issue #197)。
 *
 * 実機もエミュレータも CI に無いので、画面の部品を react-native-web で実ブラウザ
 * (chromium)に描き、DOM を読み、ボタンを押して次の画面が出ることを確かめる。
 * データ層は `src/data/testing.ts` のメモリ実装、レシピは同梱の
 * `assets/db/recipes.db` から読む。expo-router のナビゲータだけはブラウザで動かない
 * ので、画面の繋ぎ方は `scripts/e2e/entry.tsx` が持つ。
 *
 * 画面の読み込みに実ブラウザを使うので、`chromium`(または `CHROMIUM` で指した場所)が
 * 要る。フォントが無くてもテストは通る(文字は豆腐になるが DOM の文字は変わらない)。
 */
import { DatabaseSync } from 'node:sqlite';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { openScreen, type Screen } from '../scripts/screen-e2e';
import type { ScreenFixture } from '../scripts/e2e/fixture';
import { loadEngineRecipes, loadRecipeSteps } from '../src/db/recipes/load';
import { nodeRecipesDb } from '../src/db/testing';

/** アプリに焼きこむ DB そのもの。`pretest` の `npm run db:recipes` が作る。 */
const BUNDLED_DB = new URL('../assets/db/recipes.db', import.meta.url).pathname;

/** ホームが映す「今日」。端末の時計に依らないよう、決めた日にする。 */
const TODAY = '2026-03-04';

/** プロフィールの既定値(`DEFAULT_BODY`)。「何も触らずに保存」の期待値でもある。 */
const DEFAULTS = { name: 'ゲスト', sex: 'female', age: 34, goal: 'maintain' };

let screen: Screen;

beforeAll(async () => {
  const sqlite = new DatabaseSync(BUNDLED_DB, { readOnly: true });
  let fixture: ScreenFixture;
  try {
    const db = nodeRecipesDb(sqlite);
    fixture = {
      recipes: await loadEngineRecipes(db),
      // 手順は Map なので、ページに渡すときだけ対にする。
      steps: [...(await loadRecipeSteps(db))],
      today: TODAY,
    };
  } finally {
    sqlite.close();
  }
  screen = await openScreen(fixture);
}, 120_000);

afterAll(async () => {
  await screen?.close();
});

describe('起動から今日のホームまで', () => {
  it('ようこそ画面で「アカウントを作らずに始める」を押すと、何を目指すかが出る', async () => {
    await screen.reload();

    const welcome = await screen.text();
    expect(welcome).toContain('コンバン');
    expect(welcome).toContain('アカウントを作らずに始める');

    await screen.click('アカウントを作らずに始める');

    const goal = await screen.text();
    expect(goal).toContain('何を目指しますか');
    expect(goal).toContain('痩せたい');
    expect(goal).toContain('健康でいたい');
    expect(goal).toContain('体を鍛えたい');
  }, 60_000);

  it('「からだのこと」で既定値のまま保存すると、プロフィールが1人保存される', async () => {
    await screen.reload();
    await openBody(screen);
    expect(await screen.text()).toContain('からだのこと');
    expect(await screen.evaluate('window.__e2e.profiles()')).toEqual([]);

    await screen.click('この内容で保存');

    await screen.waitFor('window.__e2e.profiles().then((saved) => saved.length === 1)');
    expect(await screen.evaluate('window.__e2e.profiles()')).toEqual([
      { ...DEFAULTS, kcal: expect.any(Number) },
    ]);
  }, 60_000);

  it('保存済みのプロフィールがあると、ホームの読み込みが ready を返し今日の3食が描かれる', async () => {
    await screen.reload();
    await openBody(screen);
    await screen.click('この内容で保存');

    // ホームは開いたときにデータを読む(`loadPlanScreen`)。読み終わるまで待つ。
    await screen.waitFor("window.__e2e.home().kind !== 'loading'", 30_000);
    const home = await screen.evaluate<{
      kind: string;
      meals: { mealType: string; name: string }[];
    }>('window.__e2e.home()');

    expect(home.kind).toBe('ready');
    expect(home.meals.map((meal) => meal.mealType)).toEqual(['breakfast', 'lunch', 'dinner']);

    const drawn = await screen.text();
    expect(drawn).toContain('今日の3食');
    expect(drawn).toContain('朝食');
    expect(drawn).toContain('昼食');
    expect(drawn).toContain('夕食');
    for (const meal of home.meals) expect(drawn).toContain(meal.name);
  }, 60_000);
});

/** ようこそ → 何を目指すか → からだのこと。`src/app/start.tsx` の1段目と2段目。 */
async function openBody(screen: Screen): Promise<void> {
  await screen.click('アカウントを作らずに始める');
  await screen.waitFor("document.body.innerText.includes('何を目指しますか')");
  await screen.click('次へ');
  await screen.waitFor("document.body.innerText.includes('この内容で保存')");
}
