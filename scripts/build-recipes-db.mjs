// assets/db/recipes.sql を実行して、アプリに同梱する assets/db/recipes.db を作る。
//
// 出来た .db はコミットしない(生成物なので)。npm run db:recipes で作り直す。
// node:sqlite を使うので Node 22 以降が要る。
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = join(root, 'assets', 'db', 'recipes.sql');
const target = join(root, 'assets', 'db', 'recipes.db');

mkdirSync(dirname(target), { recursive: true });
rmSync(target, { force: true });

const db = new DatabaseSync(target);
try {
  db.exec(readFileSync(source, 'utf8'));
} finally {
  db.close();
}

console.log(`built ${target}`);
