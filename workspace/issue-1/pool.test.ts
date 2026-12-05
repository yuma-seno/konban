import { describe, it } from 'vitest';
import { loadRecipePool } from './testing';
describe('pool', () => {
  it('dump', () => {
    const pool = loadRecipePool().sort((a, b) =>
      a.mealType.localeCompare(b.mealType) || a.kcal - b.kcal,
    );
    for (const r of pool) {
      console.log(
        `${r.mealType.padEnd(9)} ${r.id.padEnd(30)} ${String(r.kcal).padStart(4)}kcal P${String(r.proteinG).padStart(5)} F${String(r.fatG).padStart(5)} C${String(r.carbsG).padStart(6)}  ${r.tags.join(',')}`,
      );
    }
  });
});
