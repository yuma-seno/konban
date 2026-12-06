import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { afterAll, afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  recipesDbName,
  updateRecipesDb,
  type RecipesDbStorage,
  type RecipesFetch,
} from './update';
import { RECIPES_DB_VERSION } from './version';

const MANIFEST_URL = 'https://cdn.example.com/recipes/manifest.json';
const NEXT = RECIPES_DB_VERSION + 1;
const NEXT_DB_URL = `https://cdn.example.com/recipes/recipes-${NEXT}.db`;

/** 同梱版の中身。版だけ差し替えた「配信されてきた DB」を作る元にする。 */
const bundledDb = readFileSync(new URL('../../../assets/db/recipes.db', import.meta.url));

/** 配信されてきた DB の材料を置く場所。端末のドキュメント領域とは混ぜない。 */
const sourceDir = mkdtempSync(join(tmpdir(), 'konban-recipes-source-'));

/**
 * テスト用の置き場所。端末の expo-file-system を node:fs と node:sqlite で満たす。
 * `src/db/testing.ts` の `nodeSqlRunner` と同じ考え方。
 */
function nodeStorage(dir: string): RecipesDbStorage {
  const path = (name: string) => join(dir, name);
  return {
    installedVersions: () =>
      readdirSync(dir).flatMap((name) => {
        const match = /^recipes-(\d+)\.db$/.exec(name);
        return match ? [Number(match[1])] : [];
      }),

    readVersion: async (name) => {
      if (!existsSync(path(name))) {
        return null;
      }
      let db: DatabaseSync | null = null;
      try {
        db = new DatabaseSync(path(name));
        const row = db.prepare('PRAGMA user_version').get();
        return Number(row?.user_version);
      } catch {
        return null;
      } finally {
        db?.close();
      }
    },

    write: async (name, bytes) => {
      writeFileSync(path(name), bytes);
    },

    rename: async (from, to) => {
      renameSync(path(from), path(to));
    },

    remove: (name) => {
      rmSync(path(name), { force: true });
    },
  };
}

/** 版だけが違う本物のレシピDB(中身は同梱版と同じ)。 */
function dbBytes(version: number): Uint8Array<ArrayBuffer> {
  const path = join(sourceDir, `source-${version}.db`);
  writeFileSync(path, bundledDb);
  const db = new DatabaseSync(path);
  try {
    db.exec(`PRAGMA user_version = ${version}`);
  } finally {
    db.close();
  }
  // `readFileSync` の Buffer は長さがファイルと一致するとは限らないので、写す。
  const source = readFileSync(path);
  const bytes = new Uint8Array(source.byteLength);
  bytes.set(source);
  return bytes;
}

/** スタブ。`routes` に無い URL は圏外として投げる。 */
function stubFetch(routes: Record<string, () => Response>): {
  fetch: RecipesFetch;
  calls: string[];
} {
  const calls: string[] = [];
  return {
    calls,
    fetch: async (url) => {
      calls.push(url);
      const route = routes[url];
      if (!route) {
        throw new Error(`unexpected fetch: ${url}`);
      }
      return route();
    },
  };
}

function manifest(version: number, dbUrl = NEXT_DB_URL): Response {
  return new Response(JSON.stringify({ version, dbUrl }));
}

describe('updateRecipesDb', () => {
  let dir: string;
  let storage: RecipesDbStorage;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'konban-recipes-update-'));
    storage = nodeStorage(dir);
    // 起動済みの端末と同じ状態: 同梱版が置いてある。
    writeFileSync(join(dir, recipesDbName(RECIPES_DB_VERSION)), bundledDb);
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  afterAll(() => {
    rmSync(sourceDir, { recursive: true, force: true });
  });

  it('新しい版があれば取得して版つきの名前で置き、旧版を消す', async () => {
    const { fetch, calls } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response(dbBytes(NEXT)),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'updated', version: NEXT });
    expect(calls).toEqual([MANIFEST_URL, NEXT_DB_URL]);
    // 旧版が消え、書きかけのファイルも残らない。
    expect(readdirSync(dir)).toEqual([recipesDbName(NEXT)]);
    expect(storage.installedVersions()).toEqual([NEXT]);
    expect(await storage.readVersion(recipesDbName(NEXT))).toBe(NEXT);
  });

  it('マニフェストの版が同じなら取得しない', async () => {
    const { fetch, calls } = stubFetch({
      [MANIFEST_URL]: () => manifest(RECIPES_DB_VERSION),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'current', version: RECIPES_DB_VERSION });
    expect(calls).toEqual([MANIFEST_URL]);
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('置いてある版のほうが新しければ、古いマニフェストで取得しない', async () => {
    writeFileSync(join(dir, recipesDbName(NEXT)), dbBytes(NEXT));
    const { fetch, calls } = stubFetch({
      [MANIFEST_URL]: () => manifest(RECIPES_DB_VERSION),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'current', version: NEXT });
    expect(calls).toEqual([MANIFEST_URL]);
  });

  it('何も置いていなくても同梱版の版で比較する', async () => {
    // アプリを更新した直後。端末にはまだ何も置いていないが、同梱版がある。
    rmSync(join(dir, recipesDbName(RECIPES_DB_VERSION)));
    const { fetch, calls } = stubFetch({
      [MANIFEST_URL]: () => manifest(RECIPES_DB_VERSION),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'current', version: RECIPES_DB_VERSION });
    expect(calls).toEqual([MANIFEST_URL]);
  });

  it('マニフェストが 404 なら何も変えない', async () => {
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => new Response('', { status: 404 }),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'failed', reason: 'manifest' });
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('圏外で取得が投げても何も変えない', async () => {
    const fetch: RecipesFetch = async () => {
      throw new Error('Network request failed');
    };

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'failed', reason: 'manifest' });
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('マニフェストの形が想定と違えば何も変えない', async () => {
    const bodies = [
      JSON.stringify({ version: String(NEXT), dbUrl: NEXT_DB_URL }),
      JSON.stringify({ version: NEXT }),
      JSON.stringify({ dbUrl: NEXT_DB_URL }),
      'not json',
    ];

    for (const body of bodies) {
      const { fetch } = stubFetch({ [MANIFEST_URL]: () => new Response(body) });
      expect(await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage })).toEqual({
        status: 'failed',
        reason: 'manifest',
      });
    }
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('SQLite ファイルが 404 なら何も変えない', async () => {
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response('', { status: 404 }),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'failed', reason: 'download' });
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('開けないファイルは置かずに何も変えない', async () => {
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response('これは SQLite ではない'),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'failed', reason: 'corrupt' });
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('置けなかったときも何も変えない', async () => {
    const failing: RecipesDbStorage = {
      ...storage,
      write: async () => {
        throw new Error('ENOSPC: no space left on device');
      },
    };
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response(dbBytes(NEXT)),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage: failing });

    expect(result).toEqual({ status: 'failed', reason: 'install' });
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('版がマニフェストと違うファイルは置かずに何も変えない', async () => {
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      // 版を上げたつもりの DB が、実は別の版の中身だった。
      [NEXT_DB_URL]: () => new Response(dbBytes(NEXT + 1)),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage });

    expect(result).toEqual({ status: 'failed', reason: 'corrupt' });
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });

  it('旧版が消せなくても新しい版は置けているので成功として返す', async () => {
    const failing: RecipesDbStorage = {
      ...storage,
      remove: () => {
        throw new Error('EBUSY: resource busy or locked');
      },
    };
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response(dbBytes(NEXT)),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage: failing });

    expect(result).toEqual({ status: 'updated', version: NEXT });
    // 消せなかった旧版だけが残る(次の起動が消す)。書きかけのファイルは残らない。
    expect(readdirSync(dir).sort()).toEqual(
      [recipesDbName(RECIPES_DB_VERSION), recipesDbName(NEXT)].sort(),
    );
    expect(await storage.readVersion(recipesDbName(NEXT))).toBe(NEXT);
  });

  it('差し替えのあとに置いてある版を数えられなくても成功として返す', async () => {
    let calls = 0;
    const failing: RecipesDbStorage = {
      ...storage,
      installedVersions: () => {
        calls += 1;
        // 1回目は差し替えるかどうかの判断、2回目は旧版を数えるところ。
        if (calls > 1) {
          throw new Error('EACCES: permission denied');
        }
        return storage.installedVersions();
      },
    };
    const { fetch } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response(dbBytes(NEXT)),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage: failing });

    expect(result).toEqual({ status: 'updated', version: NEXT });
    expect(readdirSync(dir).sort()).toEqual(
      [recipesDbName(RECIPES_DB_VERSION), recipesDbName(NEXT)].sort(),
    );
    expect(await storage.readVersion(recipesDbName(NEXT))).toBe(NEXT);
  });

  it('置いてある版を数えられなければ何も変えずに失敗で返す', async () => {
    const failing: RecipesDbStorage = {
      ...storage,
      installedVersions: () => {
        throw new Error('EACCES: permission denied');
      },
    };
    const { fetch, calls } = stubFetch({
      [MANIFEST_URL]: () => manifest(NEXT),
      [NEXT_DB_URL]: () => new Response(dbBytes(NEXT)),
    });

    const result = await updateRecipesDb({ manifestUrl: MANIFEST_URL, fetch, storage: failing });

    // 手元の版が分からないので、新しい版があるかを決められない。取得もしない。
    expect(result).toEqual({ status: 'failed', reason: 'storage' });
    expect(calls).toEqual([]);
    expect(readdirSync(dir)).toEqual([recipesDbName(RECIPES_DB_VERSION)]);
  });
});
