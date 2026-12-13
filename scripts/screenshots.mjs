/**
 * 画面のスクリーンショットを作る(#135)。栄養の3タブと月のリザルト、ようこそ画面と
 * はじめの設定、設定の画面。
 *
 * 実装した画面と `designs/130` の PNG を並べて確かめるための道具。実機や
 * シミュレータを使わず、画面の部品(`src/nutrition/screens.tsx`,
 * `src/onboarding/screens.tsx`, `src/settings/screens.tsx`)を
 * react-native-web で同じ見た目に描き、chromium で撮る。
 *
 * ## 何を描いているか
 *
 * 画面の部品そのもので、データは同梱の `assets/db/recipes.db`(実際のレシピ56品と、
 * 食材から計算したビタミン・ミネラル)から作る。DB を読む処理と expo-router は
 * 画面の外(ルート)にあるので、ここでは通らない。
 *
 * ## 走らせ方
 *
 *   npm run db:recipes           # 先にレシピDBを作る(pretest でも走る)
 *   node scripts/screenshots.mjs # /tmp/konban-screenshots に PNG を書く
 *
 * 必要なもの: `react-native-web` と `esbuild`(どちらもこのスクリプトのためだけ)、
 * `chromium`。日本語のフォントは `--font` で指定する(既定は
 * /tmp/konban-fonts/NotoSansJP-Regular.ttf)。
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const outDir = process.env.SCREENSHOT_DIR ?? '/tmp/konban-screenshots';
const fontPath = process.env.SCREENSHOT_FONT ?? '/tmp/konban-fonts/NotoSansJP-Regular.ttf';

/** 画面の大きさ。デザインの PNG と同じ比率(390 × 844)。 */
const WIDTH = 390;
const HEIGHT = 844;

/** 撮る画面。`entry.tsx` がこの名前で描き分ける。 */
const SCREENS = [
  'today',
  'week',
  'month',
  'result',
  'welcome',
  'goal',
  'body',
  'body-numbers',
  'settings',
  'settings-signed-in',
];

/**
 * 画面に映す「今日」。デザインが12月なので、月の見出しを突き合わせられるよう
 * 12月12日にする(年は月の表示に効かない)。
 */
const TODAY = '2025-12-12';

/** 献立に使うレシピ。朝・昼・夕の3食。 */
const MEALS = [
  { mealType: 'breakfast', ids: ['natto-egg-breakfast', 'egg-toast-plate', 'banana-yogurt'] },
  { mealType: 'lunch', ids: ['natto-egg-rice-lunch', 'chicken-tomato-pasta', 'taco-rice'] },
  { mealType: 'dinner', ids: ['teriyaki-chicken-set', 'saba-misoni-set', 'pork-ginger-set'] },
];

/** 基準値を引く人の設定。デザインの「30代・女性」に合わせる。 */
const PROFILE = { sex: 'female', age: 34, kcal: 1900, proteinG: 93, fatG: 42, carbsG: 254 };

function readRecipes() {
  const db = new DatabaseSync(join(root, 'assets/db/recipes.db'), { readOnly: true });
  try {
    const rows = db
      .prepare(
        'SELECT id, name, kcal, protein_g, fat_g, carbs_g, fiber_g, salt_g, nutrients FROM recipes',
      )
      .all();
    return new Map(rows.map((row) => [row.id, row]));
  } finally {
    db.close();
  }
}

/** 12月1日から12月28日までの献立。今日(12日)までを実績として数える。 */
function buildPlan(recipes) {
  const slots = [];
  for (let day = 1; day <= 28; day += 1) {
    const date = `2025-12-${String(day).padStart(2, '0')}`;
    for (const meal of MEALS) {
      const id = meal.ids[(day - 1) % meal.ids.length];
      const recipe = recipes.get(id);
      if (!recipe) throw new Error(`レシピ ${id} がありません(先に npm run db:recipes)`);
      slots.push({
        date,
        mealType: meal.mealType,
        recipeId: id,
        name: recipe.name,
        nutrition: {
          kcal: recipe.kcal,
          proteinG: recipe.protein_g,
          fatG: recipe.fat_g,
          carbsG: recipe.carbs_g,
        },
        fixed: false,
        label: null,
      });
    }
  }
  return { id: 1, profileId: 1, startDate: '2025-12-01', days: 28, createdAt: '2025-12-01T00:00:00Z', slots };
}

/** 画面が使うレシピの束。栄養素は DB の JSON に食塩を足したもの。 */
function buildRecipeMap(recipes) {
  const used = new Set(MEALS.flatMap((meal) => meal.ids));
  return [...used].map((id) => {
    const row = recipes.get(id);
    return {
      id,
      name: row.name,
      mealType: 'dinner',
      kcal: row.kcal,
      proteinG: row.protein_g,
      fatG: row.fat_g,
      carbsG: row.carbs_g,
      prepMin: 20,
      fiberG: row.fiber_g,
      saltG: row.salt_g,
      tags: [],
      ingredients: [],
      nutrients: { ...JSON.parse(row.nutrients), salt: row.salt_g ?? 0 },
    };
  });
}

function fontFace() {
  try {
    readFileSync(fontPath);
  } catch {
    console.warn(`日本語フォントがありません: ${fontPath}(文字が豆腐になります)`);
    return '';
  }
  return `@font-face { font-family: 'NotoJP'; src: url('file://${fontPath}') format('truetype'); }`;
}

function bundle(entryPath, outPath) {
  execFileSync(
    join(root, 'node_modules/.bin/esbuild'),
    [
      entryPath,
      '--bundle',
      `--outfile=${outPath}`,
      '--alias:react-native=react-native-web',
      '--jsx=automatic',
      // アイコン(assets/icon.png)を1枚の束に埋め込む。
      '--loader:.png=dataurl',
      '--loader:.tsx=tsx',
      '--define:process.env.NODE_ENV="production"',
      '--define:__DEV__=false',
      '--log-level=warning',
    ],
    { cwd: root, stdio: 'inherit' },
  );
}

/** 1画面ぶんの HTML。フィクスチャはページに埋め込む(file:// では fetch できない)。 */
function html(fixture, screen) {
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<style>
  html, body { margin: 0; padding: 0; background: #ffffff; }
  * { box-sizing: border-box; } #root, #root * { font-family: 'NotoJP', sans-serif !important; }
  #root { width: ${WIDTH}px; min-height: ${HEIGHT}px; }
  ${fontFace()}
</style></head>
<body><div id="root"></div>
<script>window.__SCREEN__ = ${JSON.stringify(screen)}; window.__FIXTURE__ = ${JSON.stringify(fixture)};</script>
<script src="bundle.js"></script></body></html>`;
}

const recipes = readRecipes();
const fixture = {
  plan: buildPlan(recipes),
  recipes: buildRecipeMap(recipes),
  profile: PROFILE,
  today: TODAY,
};

mkdirSync(outDir, { recursive: true });
const entry = join(root, 'scripts/screenshots/entry.tsx');
bundle(entry, join(outDir, 'bundle.js'));

for (const screen of SCREENS) {
  const page = join(outDir, `${screen}.html`);
  writeFileSync(page, html(fixture, screen));
  execFileSync(
    process.env.CHROMIUM ?? 'chromium',
    [
      '--headless',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      // file:// のページから同じ file:// のフォントを読むため。
      '--allow-file-access-from-files',
      `--window-size=${WIDTH},${HEIGHT}`,
      `--screenshot=${join(outDir, `${screen}.png`)}`,
      '--virtual-time-budget=3000',
      `file://${page}`,
    ],
    { stdio: 'ignore' },
  );
  console.log(`wrote ${join(outDir, `${screen}.png`)}`);
}
