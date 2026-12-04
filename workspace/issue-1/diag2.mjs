import { execSync } from 'node:child_process';
import { planMeals } from './src/solver/plan.ts';
import { loadRecipePool } from './src/solver/testing.ts';

const RECIPES = loadRecipePool();
const NEW = ['natto-egg-breakfast','overnight-oatmeal','egg-toast-plate','chicken-congee-breakfast','tamago-sand','sasami-salad-bowl','tuna-avocado-don','chicken-tomato-pasta','keema-curry','taco-rice','boiled-egg-snack','kinako-yogurt','baked-sweet-potato','chicken-tomato-stew','salmon-muniere','pork-shabu-salad','beef-stamina-stirfry-set','pork-chive-stirfry'];
const targets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };
const NUT = ['kcal','proteinG','fatG','carbsG'];
function report(label, recipes) {
  const r = planMeals({ recipes, profile: { targets }, startDate: '2026-01-05', days: 30 });
  const line = NUT.map((n) => {
    const dev = r.days.map((d) => d.actual[n] - targets[n]);
    const mean = dev.reduce((a,b)=>a+b,0)/dev.length;
    const ratios = dev.map((v) => Math.abs(v)/targets[n]);
    const m = ratios.reduce((a,b)=>a+b,0)/ratios.length;
    const actual = r.days.reduce((s,d)=>s+d.actual[n],0)/r.days.length;
    return `${n}: actual=${actual.toFixed(0)} signed=${mean>=0?'+':''}${mean.toFixed(1)} mean=${m.toFixed(4)} max=${Math.max(...ratios).toFixed(3)}`;
  });
  console.log('==', label);
  for (const l of line) console.log('  ', l);
}
report('38品 (new pool)', RECIPES);
report('20品 (old pool)', RECIPES.filter((r) => !NEW.includes(r.id)));
