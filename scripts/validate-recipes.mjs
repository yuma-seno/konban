#!/usr/bin/env node
//
// recipes/*.yaml(レシピDBの正)を検証する。npm run db:validate で単体で走り、
// scripts/build-recipes-db.mjs の内部からも呼ばれる。テストは
// src/db/recipes/validate.test.ts が、意図的に壊した YAML を落とすことと、
// 実データが通ることを CLI 経由で確かめている。
//
// 検証の考え方:
// - 構造はここで全部見る。知らないキー・型の誤り・範囲外の値を落とす。
// - 栄養の整合性は PFC を 4-4-9 kcal 換算して照合する。許容差は
//   max(30 kcal, kcal の 8%)。成分表の丸め(0.1g 刻みの PFC)と、食品表示の
//   補正(食物繊維やアルコールの換算など)による小幅のずれを吸収しつつ、桁の
//   読み違いや列の取り違えのような粗い間違いを落とすのが狙い。kcal は原則、
//   換算値を丸めた値を書く。食品表示など確度の高い値があれば、閾値内でそれを
//   優先してよい。
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

import { INGREDIENT_GROUP } from '../src/nutrition/composition.ts';

export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

const RECIPE_KEYS = [
  'id',
  'name',
  'mealType',
  'prepMin',
  'kcal',
  'proteinG',
  'fatG',
  'carbsG',
  'fiberG',
  'saltG',
  'tags',
  'ingredients',
  'steps',
];
const INGREDIENT_KEYS = ['name', 'g'];
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** 栄養照合(4-4-9)の許容差。理由はファイル上部のコメント。 */
export function kcalTolerance(kcal) {
  return Math.max(30, kcal * 0.08);
}

/** PFC を 4-4-9 換算したエネルギー(kcal)。 */
export function estimatedKcal(proteinG, fatG, carbsG) {
  return 4 * proteinG + 9 * fatG + 4 * carbsG;
}

function isNumber1Decimal(value) {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    Math.abs(value * 10 - Math.round(value * 10)) < 1e-9
  );
}

function fail(errors, file, message) {
  errors.push(`${file}: ${message}`);
}

function checkNumber(errors, file, key, value, { min, max, integer = false, optional = false }) {
  if (value === undefined) {
    if (!optional) fail(errors, file, `${key} がありません`);
    return;
  }
  if (integer && !Number.isInteger(value)) {
    fail(errors, file, `${key} は整数にしてください(いま ${JSON.stringify(value)})`);
    return;
  }
  if (!integer && !isNumber1Decimal(value)) {
    fail(errors, file, `${key} は小数1位までの数にしてください(いま ${JSON.stringify(value)})`);
    return;
  }
  if (value < min || value > max) {
    fail(errors, file, `${key} は ${min}〜${max} の範囲にしてください(いま ${value})`);
  }
}

function checkString(errors, file, key, value, optional = false) {
  if (value === undefined) {
    if (!optional) fail(errors, file, `${key} がありません`);
    return;
  }
  if (typeof value !== 'string' || value.trim() === '') {
    fail(errors, file, `${key} は空でない文字列にしてください`);
  }
}

function validateRecipe(data, file, errors) {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    fail(errors, file, 'YAML の最上位はマッピングにしてください');
    return;
  }

  const unknown = Object.keys(data).filter((key) => !RECIPE_KEYS.includes(key));
  if (unknown.length > 0) {
    fail(errors, file, `使えないキー: ${unknown.join(', ')}(typo の疑い。使えるのは ${RECIPE_KEYS.join(', ')})`);
  }

  if (typeof data.id === 'string' && !ID_PATTERN.test(data.id)) {
    fail(errors, file, `id は小文字英数字とハイフンにしてください(いま "${data.id}")`);
  }
  // 形式と、docs/recipes.md の「ファイル名と揃える」の両方を見る。型の誤り・欠落は上の
  // checkString で落とす。
  checkString(errors, file, 'id', data.id);
  if (typeof data.id === 'string' && ID_PATTERN.test(data.id)) {
    const basename = file.split('/').at(-1)?.replace(/\.ya?ml$/, '');
    if (basename !== data.id) {
      fail(errors, file, `id はファイル名と揃えてください(ファイル名 ${basename}, id "${data.id}")`);
    }
  }
  checkString(errors, file, 'name', data.name);
  if (data.mealType !== undefined && !MEAL_TYPES.includes(data.mealType)) {
    fail(errors, file, `mealType は ${MEAL_TYPES.join(' / ')} のどれかにしてください(いま "${data.mealType}")`);
  } else if (data.mealType === undefined) {
    fail(errors, file, 'mealType がありません');
  }
  checkNumber(errors, file, 'kcal', data.kcal, { min: 50, max: 2000, integer: true });
  checkNumber(errors, file, 'proteinG', data.proteinG, { min: 0, max: 250 });
  checkNumber(errors, file, 'fatG', data.fatG, { min: 0, max: 250 });
  checkNumber(errors, file, 'carbsG', data.carbsG, { min: 0, max: 350 });
  checkNumber(errors, file, 'prepMin', data.prepMin, { min: 0, max: 480, integer: true });
  checkNumber(errors, file, 'fiberG', data.fiberG, { min: 0, max: 100, optional: true });
  checkNumber(errors, file, 'saltG', data.saltG, { min: 0, max: 100, optional: true });

  if (data.tags !== undefined) {
    if (!Array.isArray(data.tags) || data.tags.some((tag) => typeof tag !== 'string' || tag.trim() === '')) {
      fail(errors, file, 'tags は空でない文字列の配列にしてください');
    } else {
      const duplicates = data.tags.filter((tag, index) => data.tags.indexOf(tag) !== index);
      if (duplicates.length > 0) fail(errors, file, `tags に重複があります: ${duplicates.join(', ')}`);
    }
  } else {
    fail(errors, file, 'tags がありません(空配列でよいので必須)');
  }

  validateIngredients(data.ingredients, file, errors);
  validateSteps(data.steps, file, errors);

  // 栄養の整合性。型が正しい値のときだけ照合する。
  if (
    Number.isInteger(data.kcal) &&
    isNumber1Decimal(data.proteinG) &&
    isNumber1Decimal(data.fatG) &&
    isNumber1Decimal(data.carbsG)
  ) {
    const estimate = estimatedKcal(data.proteinG, data.fatG, data.carbsG);
    const tolerance = kcalTolerance(data.kcal);
    if (Math.abs(data.kcal - estimate) > tolerance) {
      fail(
        errors,
        file,
        `kcal が PFC(4-4-9 換算)と合いません: kcal=${data.kcal}, 換算=${estimate.toFixed(1)} (許容差 ±${tolerance.toFixed(1)})`,
      );
    }
  }
}

function validateIngredients(ingredients, file, errors) {
  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    fail(errors, file, 'ingredients は食材 1 つ以上の配列にしてください');
    return;
  }
  const seen = new Map();
  for (const [index, ingredient] of ingredients.entries()) {
    const label = `ingredients[${index}]`;
    if (ingredient === null || typeof ingredient !== 'object' || Array.isArray(ingredient)) {
      fail(errors, file, `${label} は {name, g} のマッピングにしてください`);
      continue;
    }
    const unknown = Object.keys(ingredient).filter((key) => !INGREDIENT_KEYS.includes(key));
    if (unknown.length > 0) fail(errors, file, `${label} に使えないキー: ${unknown.join(', ')}`);
    checkString(errors, file, `${label}.name`, ingredient.name);
    const g = ingredient.g;
    if (g === undefined) {
      fail(errors, file, `${label}.g がありません`);
    } else if (!isNumber1Decimal(g) || g <= 0 || g > 5000) {
      fail(errors, file, `${label}.g は 0 より大きく 5000 以下の数にしてください(いま ${JSON.stringify(g)})`);
    }
    if (typeof ingredient.name === 'string' && ingredient.name.trim() !== '') {
      if (seen.has(ingredient.name)) {
        fail(errors, file, `${label} の食材「${ingredient.name}」が ${seen.get(ingredient.name)} と重複しています`);
      } else {
        seen.set(ingredient.name, label);
      }
      // ビタミン・ミネラルは食材から積み上げる(#135)。食品群に無い食材は
      // 栄養価 0 として黙って通ってしまうので、ここで落として表に足させる。
      if (!(ingredient.name in INGREDIENT_GROUP)) {
        fail(
          errors,
          file,
          `${label} の食材「${ingredient.name}」が src/nutrition/composition.ts の食品群にありません(足すか、既存の群に寄せてください)`,
        );
      }
    }
  }
}

function validateSteps(steps, file, errors) {
  if (!Array.isArray(steps) || steps.length === 0) {
    fail(errors, file, 'steps は手順 1 つ以上の配列にしてください');
    return;
  }
  for (const [index, step] of steps.entries()) {
    if (typeof step !== 'string' || step.trim() === '') {
      fail(errors, file, `steps[${index}] は空でない文字列にしてください`);
    }
  }
}

function listYamlFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir).sort()) {
    const path = `${dir}/${entry}`;
    if (statSync(path).isDirectory()) {
      files.push(...listYamlFiles(path));
    } else if (entry.endsWith('.yaml') || entry.endsWith('.yml')) {
      files.push(path);
    }
  }
  return files;
}

/**
 * `dir` 配下の YAML を読んで検証し、データとエラーの文言を返す。
 * 生成側(scripts/build-recipes-db.mjs)とテストの両方が使う口。
 */
export function loadRecipes(dir) {
  const errors = [];
  const recipes = [];
  const idFiles = new Map();

  for (const file of listYamlFiles(dir)) {
    const relativeFile = relative(process.cwd(), file) || file;
    let data;
    try {
      data = parse(readFileSync(file, 'utf8'));
    } catch (error) {
      fail(errors, relativeFile, `YAML として読めません: ${error.message}`);
      continue;
    }
    validateRecipe(data, relativeFile, errors);

    if (typeof data?.id === 'string' && ID_PATTERN.test(data.id)) {
      if (idFiles.has(data.id)) {
        fail(errors, relativeFile, `id "${data.id}" が ${idFiles.get(data.id)} と重複しています`);
      } else {
        idFiles.set(data.id, relativeFile);
      }
    }
    recipes.push({ file: relativeFile, data });
  }

  recipes.sort((a, b) => a.file.localeCompare(b.file));
  return { recipes, errors };
}

/** PR に貼れる一覧表を markdown で出す。 */
function printTable(recipes) {
  console.log('| 名前 | kcal | タンパク質(g) | 脂質(g) | 炭水化物(g) | 調理時間(分) | 食事タイプ | id |');
  console.log('| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const { data } of recipes) {
    console.log(
      `| ${data.name} | ${data.kcal} | ${data.proteinG} | ${data.fatG} | ${data.carbsG} | ${data.prepMin} | ${data.mealType} | ${data.id} |`,
    );
  }
}

function main(argv) {
  let dir = 'recipes';
  let table = false;
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--dir') {
      dir = argv[index + 1];
      index += 1;
    } else if (argv[index] === '--table') {
      table = true;
    }
  }

  const { recipes, errors } = loadRecipes(dir);
  if (errors.length > 0) {
    console.error(`レシピの検証に失敗しました(${errors.length} 件)`);
    for (const error of errors) console.error(`  ${error}`);
    return 1;
  }

  if (table) printTable(recipes);

  const counts = MEAL_TYPES.map((type) => {
    const count = recipes.filter(({ data }) => data.mealType === type).length;
    return count > 0 ? `${type} ${count}` : null;
  }).filter(Boolean);
  console.log(`OK: ${recipes.length} 件 (${counts.join(', ')})`);
  return 0;
}

// CLI として直接起きたときだけ走る。テストや生成スクリプトからは loadRecipes を使う。
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exit(main(process.argv.slice(2)));
}
