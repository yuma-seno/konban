// 追加レシピの栄養を食材の成分値(100g あたり)から積算し、YAML を書き出す。
// 値は日本食品標準成分表の概算。kcal は 4-4-9 換算を丸めた値を使う。
import { writeFileSync } from 'node:fs';

const D = '/home/runner/work/konban/konban/recipes';

// kcal, P, F, C, fiber, salt (100g あたり)
const F = {
  白米: [156, 2.5, 0.3, 35.6, 1.5, 0],
  玄米ごはん: [152, 2.8, 1.0, 34.2, 1.4, 0],
  切り餅: [223, 4.0, 0.6, 50.3, 0.4, 0],
  こしあん: [210, 4.4, 0.5, 48.5, 3.6, 0],
  梅干し: [33, 0.7, 0.1, 7.0, 2.5, 15],
  焼きのり: [297, 41.0, 3.7, 44.3, 34.0, 1.5],
  りんご: [56, 0.2, 0.3, 15.4, 1.4, 0],
  はちみつ: [329, 0.3, 0.0, 81.9, 0, 0],
  食パン: [264, 9.3, 4.4, 46.4, 2.3, 1.2],
  きなこ: [418, 18.3, 10.6, 30.0, 16.0, 0],
  とうもろこし: [92, 3.6, 1.7, 16.8, 2.3, 0],
  しょうゆ: [71, 7.7, 0.0, 10.1, 0, 14.5],
  バター: [745, 0.6, 81.0, 0.2, 0, 1.9],
  無糖ヨーグルト: [62, 3.6, 3.0, 4.9, 0, 0.1],
  牛乳: [61, 3.3, 3.8, 4.8, 0, 0.1],
  卵: [142, 12.2, 10.2, 0.4, 0, 0.4],
  ホットケーキミックス: [373, 8.0, 4.0, 75.0, 1.5, 1.2],
  グラノーラ: [400, 7.0, 16.0, 65.0, 4.0, 0.4],
  バナナ: [93, 1.1, 0.2, 22.5, 1.1, 0],
  納豆: [190, 16.5, 10.0, 12.1, 6.7, 0],
  味噌: [182, 12.5, 6.0, 21.7, 4.9, 12.4],
  顆粒だし: [228, 24.0, 2.5, 20.0, 0, 50],
  ねぎ: [34, 2.5, 0.3, 9.0, 2.5, 0],
  ゆでうどん: [95, 2.6, 0.4, 21.2, 1.0, 0.5],
  ほうれん草: [20, 2.2, 0.4, 3.1, 2.8, 0],
  にんじん: [39, 0.7, 0.2, 9.3, 2.4, 0.1],
  乾パスタ: [378, 13.0, 1.8, 71.5, 3.0, 0],
  しめじ: [22, 2.7, 0.5, 4.5, 3.5, 0],
  ベーコン: [400, 13.0, 36.0, 0.5, 0, 2.0],
  オリーブオイル: [921, 0, 100.0, 0, 0, 0],
  大葉: [32, 3.3, 0.7, 5.2, 5.1, 0],
  'ツナ缶(水煮)': [71, 16.0, 0.7, 0.2, 0, 0.8],
  トマト: [20, 0.7, 0.1, 3.9, 1.0, 0],
  なす: [22, 1.1, 0.1, 5.4, 2.2, 0],
  粉チーズ: [440, 44.0, 30.0, 2.0, 0, 3.5],
  木綿豆腐: [73, 7.0, 4.9, 1.5, 1.1, 0],
  白菜: [14, 0.8, 0.1, 3.2, 1.3, 0],
  片栗粉: [338, 0.1, 0.1, 84.0, 0, 0],
  みりん: [241, 0.3, 0.0, 43.2, 0, 0],
  ごま油: [921, 0, 100.0, 0, 0, 0],
  キャベツ: [23, 1.3, 0.2, 5.2, 1.8, 0],
  'ツナ缶': [71, 16.0, 0.7, 0.2, 0, 0.8],
};

const round1 = (value) => Math.round(value * 10) / 10;

function build(recipe) {
  let kcal = 0, p = 0, f = 0, c = 0, fiber = 0, salt = 0;
  for (const [name, g] of recipe.ingredients) {
    const row = F[name];
    if (!row) throw new Error(`成分値がない: ${name}`);
    const k = g / 100;
    kcal += row[0] * k;
    p += row[1] * k;
    f += row[2] * k;
    c += row[3] * k;
    fiber += row[4] * k;
    salt += row[5] * k;
  }
  return {
    ...recipe,
    kcal: Math.round(4 * p + 9 * f + 4 * c),
    proteinG: round1(p),
    fatG: round1(f),
    carbsG: round1(c),
    fiberG: round1(fiber),
    saltG: round1(salt),
  };
}

const recipes = [
  { id: 'onigiri-snack', name: '梅おにぎり', mealType: 'snack', prepMin: 5, tags: ['和食', '間食'],
    comment: '梅おにぎり。炊いたごはんを握るだけの間食。',
    ingredients: [['白米', 110], ['梅干し', 12], ['焼きのり', 1]],
    steps: ['白米は炊いておく(分量は炊きあがり)。', 'ごはんを握って梅干しを包み、焼きのりを巻く。'] },
  { id: 'grilled-mochi-snack', name: '磯部焼き餅', mealType: 'snack', prepMin: 8, tags: ['和食', '間食'],
    comment: '焼いた餅にしょうゆをからめてのりを巻く間食。',
    ingredients: [['切り餅', 100], ['しょうゆ', 5], ['焼きのり', 1]],
    steps: ['餅は半分に切ってオーブントースターで焼く。', 'しょうゆをからめて焼きのりを巻く。'] },
  { id: 'apple-honey-snack', name: 'りんごのはちみつ煮', mealType: 'snack', prepMin: 10, tags: ['間食'],
    comment: '甘さをおさえた果物の間食。',
    ingredients: [['りんご', 200], ['はちみつ', 10]],
    steps: ['りんごはいちょう切りにする。', '耐熱皿に入れてはちみつをかけ、電子レンジで3分加熱する。'] },
  { id: 'kinako-toast-snack', name: 'きなこはちみつトースト', mealType: 'snack', prepMin: 5, tags: ['和食', '間食'],
    comment: '半枚の食パンにきなこと はちみつをのせた甘い間食。',
    ingredients: [['食パン', 40], ['きなこ', 6], ['はちみつ', 10]],
    steps: ['食パンは耳を残したまま半分に切る。', 'トーストしてはちみつをぬり、きなこをふる。'] },
  { id: 'oshiruko-snack', name: 'おしるこ', mealType: 'snack', prepMin: 8, tags: ['和食', '間食'],
    comment: 'あんと餅の温かい間食。',
    ingredients: [['こしあん', 50], ['切り餅', 30]],
    steps: ['餅は半分に切って焼く。', '鍋であんと水100mlを温め、餅を入れて煮る。'] },
  { id: 'grilled-corn-snack', name: '焼きとうもろこし', mealType: 'snack', prepMin: 12, tags: ['和食', '間食'],
    comment: '腹持ちのよい野菜の間食。',
    ingredients: [['とうもろこし', 150], ['しょうゆ', 5]],
    steps: ['とうもろこしは皮をむいてオーブントースターで焼く。', 'しょうゆをかけて仕上げる。'] },

  { id: 'anko-toast-breakfast', name: 'あんバタートーストとヨーグルト', mealType: 'breakfast', prepMin: 8,
    tags: ['和食', '乳'],
    comment: 'あんバタートーストにヨーグルト。炭水化物を主役にした朝食。',
    ingredients: [['食パン', 60], ['こしあん', 40], ['バター', 8], ['無糖ヨーグルト', 80]],
    steps: ['食パンをトーストしてバターをぬる。', 'こしあんをのせ、無糖ヨーグルトを添える。'] },
  { id: 'pancake-breakfast', name: 'ホットケーキ', mealType: 'breakfast', prepMin: 15,
    tags: ['洋食', '卵', '乳'],
    comment: '休日の朝食に。甘いものが食べたい朝に向く。',
    ingredients: [['ホットケーキミックス', 60], ['牛乳', 50], ['卵', 25], ['はちみつ', 10], ['バター', 5]],
    steps: ['ホットケーキミックスに牛乳と卵を加えて混ぜる。', 'フライパンにバターを溶かして両面を焼く。', 'はちみつをかける。'] },
  { id: 'granola-yogurt-breakfast', name: 'グラノーラヨーグルト', mealType: 'breakfast', prepMin: 3,
    tags: ['洋食', '乳'],
    comment: '切ってかけるだけの朝食。',
    ingredients: [['グラノーラ', 50], ['無糖ヨーグルト', 100], ['バナナ', 80]],
    steps: ['バナナは輪切りにする。', '器にヨーグルトとバナナを入れ、グラノーラをかける。'] },

  { id: 'natto-egg-rice-lunch', name: '納豆卵かけごはんと味噌汁', mealType: 'lunch', prepMin: 10,
    tags: ['和食', '卵'],
    comment: '納豆と卵のごはん。味噌汁を添えた昼食。',
    ingredients: [['白米', 180], ['納豆', 40], ['卵', 25], ['味噌', 10], ['顆粒だし', 2], ['ねぎ', 10]],
    steps: ['白米は炊いておく(分量は炊きあがり)。', 'ごはんに納豆と卵をのせて混ぜる。', '味噌と顆粒だしで味噌汁を作り、ねぎを加える。'] },
  { id: 'vegetable-udon', name: '野菜たっぷりうどん', mealType: 'lunch', prepMin: 15,
    tags: ['和食', '麺', '卵'],
    comment: '麺と野菜で炭水化物をとる昼食。',
    ingredients: [['ゆでうどん', 300], ['卵', 50], ['ほうれん草', 50], ['にんじん', 20], ['顆粒だし', 2], ['しょうゆ', 15]],
    steps: ['鍋に水400mlと顆粒だしを沸かし、しょうゆで味をつける。', 'ほうれん草とにんじんを加えて煮て、うどんを入れる。', '溶き卵を回し入れ��火を止める。'] },
  { id: 'mushroom-pasta-lunch', name: 'きのこの和風パスタ', mealType: 'lunch', prepMin: 15,
    tags: ['洋食', '麺', '豚肉'],
    comment: 'きのことベーコンの和風パスタ。',
    ingredients: [['乾パスタ', 90], ['しめじ', 60], ['ベーコン', 15], ['オリーブオイル', 8], ['しょうゆ', 10], ['大葉', 2]],
    steps: ['パスタは表示どおりにゆでる。', 'フライパンにオリーブオイルときのこ、ベーコンを炒める。', 'パスタを加えてしょうゆで味を調え、大葉を散らす。'] },

  { id: 'tomato-tuna-pasta', name: 'トマトとツナのパスタ', mealType: 'dinner', prepMin: 20,
    tags: ['洋食', '麺', '魚'],
    comment: '夜のパスタ。炭水化物をしっかりとりたい日に。',
    ingredients: [['乾パスタ', 100], ['ツナ缶(水煮)', 30], ['トマト', 80], ['なす', 60], ['オリーブオイル', 10], ['粉チーズ', 5]],
    steps: ['パスタは表示どおりにゆでる。', 'フライパンでなすをオリーブオイルで炒め、ツナとトマトを加えて煮る。', 'パスタを和えて粉チーズをふる。'] },
  { id: 'tofu-ankake-rice', name: '豆腐と野菜のあんかけごはん', mealType: 'dinner', prepMin: 20,
    tags: ['和食', '豆腐', '丼'],
    comment: '豆腐と野菜のあんをごはんにかける晩ごはん。',
    ingredients: [['白米', 180], ['木綿豆腐', 100], ['白菜', 60], ['しめじ', 30], ['にんじん', 20], ['片栗粉', 5], ['しょうゆ', 10], ['みりん', 5], ['ごま油', 5]],
    steps: ['白米は炊いておく(分量は炊きあがり)。', 'フライパンにごま油を熱し、豆腐と野菜を炒める。', 'しょうゆとみりんを加え、水溶き片栗粉でとろみをつける。', 'ごはんにかける。'] },
];

for (const recipe of recipes) {
  const r = build(recipe);
  const lines = [];
  lines.push(`# ${r.comment}`);
  lines.push(`id: ${r.id}`);
  lines.push(`name: ${r.name}`);
  lines.push(`mealType: ${r.mealType}`);
  lines.push(`prepMin: ${r.prepMin}`);
  lines.push(`kcal: ${r.kcal}`);
  lines.push(`proteinG: ${r.proteinG.toFixed(1)}`);
  lines.push(`fatG: ${r.fatG.toFixed(1)}`);
  lines.push(`carbsG: ${r.carbsG.toFixed(1)}`);
  lines.push(`fiberG: ${r.fiberG.toFixed(1)}`);
  lines.push(`saltG: ${r.saltG.toFixed(1)}`);
  lines.push(`tags: [${r.tags.join(', ')}]`);
  lines.push('ingredients:');
  for (const [name, g] of r.ingredients) lines.push(`  - {name: ${name}, g: ${g}}`);
  lines.push('steps:');
  for (const step of r.steps) lines.push(`  - ${step}`);
  writeFileSync(`${D}/${r.id}.yaml`, `${lines.join('\n')}\n`);
  console.log(
    `${r.mealType.padEnd(9)} ${r.id.padEnd(24)} ${String(r.kcal).padStart(3)} kcal  P ${r.proteinG.toFixed(1).padStart(4)}  F ${r.fatG.toFixed(1).padStart(4)}  C ${r.carbsG.toFixed(1).padStart(5)}`,
  );
}
