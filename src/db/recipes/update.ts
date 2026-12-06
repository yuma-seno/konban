import { RECIPES_DB_VERSION } from './version';

/** 端末に置くレシピDBのファイル名。版ごとに別ファイルにして、開く側が新しいものを選ぶ。 */
export function recipesDbName(version: number): string {
  return `recipes-${version}.db`;
}

/**
 * いま使う版。同梱版と、置いてある版のうち一番新しいもの。
 *
 * 同梱版を必ず含めるのは、アプリを更新して同梱版が上がったときに、配信されている
 * 古い版へ戻さないため。開く側(`openRecipesDb`)も同じ規則で選ぶ。
 */
export function activeRecipesVersion(installed: number[]): number {
  return Math.max(RECIPES_DB_VERSION, ...installed);
}

/**
 * 書きかけのファイル名。
 *
 * `recipes-<版>.db` の名前は開けると確かめたものだけに使う。ダウンロードの途中で
 * 落ちても、中途半端なファイルがその名前で残らないようにする。
 */
function pendingDbName(version: number): string {
  return `recipes-${version}.pending.db`;
}

/**
 * レシピDBの置き場所。端末では expo-file-system、テストでは node:fs。
 *
 * 取得(URL と fetch)だけでなくファイル操作も口にしているのは、ダウンロードから
 * 差し替えまでを実ファイル・実 SQLite で試すため。端末側の実装そのものはこの環境で
 * 動かせないので、判断(置いてよいか)をテストできるこちら側に寄せてある。
 */
export type RecipesDbStorage = {
  /** ドキュメント領域にある `recipes-<版>.db` の版。 */
  installedVersions(): number[];
  /** その名前のファイルを SQLite として開き `PRAGMA user_version` を返す。開けなければ null。 */
  readVersion(name: string): Promise<number | null>;
  /** その名前のファイルに書き出す(無ければ作る)。 */
  write(name: string, bytes: Uint8Array): Promise<void>;
  /** その名前のファイルを別名に移す。 */
  rename(from: string, to: string): Promise<void>;
  /** その名前のファイルを消す。無ければ何もしない。 */
  remove(name: string): void;
};

/**
 * 配信側が置く `manifest.json` の、アプリが読む部分。
 * `dbUrl` は SQLite ファイルの絶対 URL。
 */
export type RecipesManifest = {
  version: number;
  dbUrl: string;
};

/**
 * 取得の口。端末では `fetch` をそのまま渡す。
 * 使うのはこの3つだけなので、`Response` 全体ではなく必要な形で受ける。
 */
export type RecipesFetch = (url: string) => Promise<{
  ok: boolean;
  json(): Promise<unknown>;
  arrayBuffer(): Promise<ArrayBuffer>;
}>;

export type RecipesUpdateFailure =
  /**
   * 端末に置いてある版を読めなかった。差し替えの前段で、まだ何も変えていない。
   *
   * `install` と分けているのは、こちらが書き込みではなく置き場所の読み取りの失敗で、
   * 空き容量を疑っても直らないため。
   */
  | 'storage'
  /** `manifest.json` が取れない・形が違う。 */
  | 'manifest'
  /** SQLite ファイルが取れない。 */
  | 'download'
  /** 取れたが SQLite として開けない、または版が manifest と違う。 */
  | 'corrupt'
  /** 端末に置けなかった(空き容量など)。 */
  | 'install';

export type RecipesUpdateResult =
  /** 新しい版を置いた。次に `openRecipesDb()` したときからその版になる。 */
  | { status: 'updated'; version: number }
  /** 置いてある版と同じか古い。取得していない。 */
  | { status: 'current'; version: number }
  /** 何も変えられなかった。いまの DB のまま続く。 */
  | { status: 'failed'; reason: RecipesUpdateFailure };

export type RecipesUpdateOptions = {
  /** `manifest.json` の URL。配信先は呼び出し側が決める。 */
  manifestUrl: string;
  fetch: RecipesFetch;
  storage: RecipesDbStorage;
};

/**
 * 配信されている新しい版のレシピDBに入れ替える。起動時に呼ぶ想定。
 *
 * 失敗は投げずに結果で返す。オフラインファーストなので、配信が落ちている・圏外・
 * 落ちてきたファイルが壊れている、のいずれでも手元の DB のまま動き続ける。
 * 新しい版が無ければ何もしない(ダウンロードもしない)。
 *
 * 入れ替え先は `recipes-<版>.db`。同梱版と同じ名前にするので、開く側
 * (`openRecipesDb`)は「置いてある中で一番新しい版」を選ぶだけでよい。
 */
export async function updateRecipesDb(
  options: RecipesUpdateOptions,
): Promise<RecipesUpdateResult> {
  const { manifestUrl, fetch, storage } = options;
  const installed = readInstalledVersions(storage);
  if (!installed) {
    // 手元の版が分からないと新しい版があるかどうかも決められない。何も変えずに諦める。
    return { status: 'failed', reason: 'storage' };
  }
  const current = activeRecipesVersion(installed);

  const manifest = await fetchManifest(manifestUrl, fetch);
  if (!manifest) {
    return { status: 'failed', reason: 'manifest' };
  }
  if (manifest.version <= current) {
    return { status: 'current', version: current };
  }

  const bytes = await download(manifest.dbUrl, fetch);
  if (!bytes) {
    return { status: 'failed', reason: 'download' };
  }

  const pending = pendingDbName(manifest.version);
  try {
    await storage.write(pending, bytes);
    // 開けない・版が違うファイルは置かない。ここを緩めると、壊れた DB が
    // `recipes-<版>.db` の名前で残り、次の起動がそれを開くことになる。
    if ((await storage.readVersion(pending)) !== manifest.version) {
      tryRemove(storage, pending);
      return { status: 'failed', reason: 'corrupt' };
    }
    await storage.rename(pending, recipesDbName(manifest.version));
  } catch {
    tryRemove(storage, pending);
    return { status: 'failed', reason: 'install' };
  }

  // 置き換わったので旧版は要らない。数えられなくても、消せなくても、次の起動が同じことをする。
  for (const version of readInstalledVersions(storage) ?? []) {
    if (version !== manifest.version) {
      tryRemove(storage, recipesDbName(version));
    }
  }
  return { status: 'updated', version: manifest.version };
}

/** 置いてある版。置き場所を読めない端末では null(何も分からない)。 */
function readInstalledVersions(storage: RecipesDbStorage): number[] | null {
  try {
    return storage.installedVersions();
  } catch {
    return null;
  }
}

/**
 * 消せなくても結果を変えない削除。
 *
 * 残ったファイルは次の起動が同じことをするので、ここで投げると「失敗は投げずに
 * 結果で返す」の約束だけが破れる。消せたかどうかは結果に載せない。
 */
function tryRemove(storage: RecipesDbStorage, name: string): void {
  try {
    storage.remove(name);
  } catch {
    // 次の起動が消す。
  }
}

async function fetchManifest(
  manifestUrl: string,
  fetch: RecipesFetch,
): Promise<RecipesManifest | null> {
  try {
    const response = await fetch(manifestUrl);
    if (!response.ok) {
      return null;
    }
    const body: unknown = await response.json();
    return isManifest(body) ? body : null;
  } catch {
    return null;
  }
}

function isManifest(value: unknown): value is RecipesManifest {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const manifest = value as Partial<RecipesManifest>;
  return (
    typeof manifest.version === 'number' &&
    Number.isInteger(manifest.version) &&
    manifest.version >= 1 &&
    typeof manifest.dbUrl === 'string' &&
    manifest.dbUrl.length > 0
  );
}

async function download(url: string, fetch: RecipesFetch): Promise<Uint8Array | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return null;
    }
    return new Uint8Array(await response.arrayBuffer());
  } catch {
    return null;
  }
}
