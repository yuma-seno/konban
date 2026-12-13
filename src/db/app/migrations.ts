/**
 * app.db(ユーザーデータ)のマイグレーション。
 *
 * 適用済みの版は SQLite 自身が持つ `PRAGMA user_version` に記録する。版は 1 から
 * 連番で、`appMigrations` の順に適用する。
 *
 * drizzle-kit の生成するマイグレーションは使っていない。React Native では生成された
 * SQL を babel-plugin-inline-import で JS に埋めこむ工程が要り、Babel と Metro の
 * 設定を両方足すことになる。いま足す SQL は数行なので、工程を増やすより、実行する
 * SQL がそのままコードに読める形で持つほうが安全に読める。
 */

/** SQL を実行できる最小の口。expo-sqlite の SQLiteDatabase がそのまま満たす。 */
export type SqlRunner = {
  execAsync(source: string): Promise<void>;
  getFirstAsync<T>(source: string): Promise<T | null>;
};

export type Migration = {
  /** 1 から連番。適用済みの版と比べて大きいものだけを流す。 */
  readonly version: number;
  readonly sql: string;
};

export const appMigrations: readonly Migration[] = [
  {
    version: 1,
    sql: `
      CREATE TABLE profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        kcal_target INTEGER NOT NULL,
        protein_g INTEGER NOT NULL,
        fat_g INTEGER NOT NULL,
        carbs_g INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );
    `,
  },
  {
    // 献立・1食ずつの行と、プロフィールの制約条件(避けたいタグ・調理時間の上限)。
    // 既にあるプロフィールは avoid_tags を空配列で埋める(列を足すだけなので、
    // 行を作り直さずに済む)。
    version: 2,
    sql: `
      ALTER TABLE profiles ADD COLUMN avoid_tags TEXT NOT NULL DEFAULT '[]';
      ALTER TABLE profiles ADD COLUMN max_prep_min INTEGER;

      CREATE TABLE plans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        profile_id INTEGER NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
        start_date TEXT NOT NULL,
        days INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );
      CREATE UNIQUE INDEX plans_period ON plans (profile_id, start_date, days);

      CREATE TABLE meal_slots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        plan_id INTEGER NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
        date TEXT NOT NULL,
        meal_type TEXT NOT NULL,
        recipe_id TEXT,
        name TEXT NOT NULL,
        kcal REAL NOT NULL,
        protein_g REAL NOT NULL,
        fat_g REAL NOT NULL,
        carbs_g REAL NOT NULL,
        fixed INTEGER NOT NULL,
        label TEXT
      );
      CREATE UNIQUE INDEX meal_slots_position ON meal_slots (plan_id, date, meal_type);
    `,
  },
  {
    // ビタミン・ミネラルの基準値(食事摂取基準)を引くための年齢と性別(#135)。
    // からだの情報のうち、保存するのはこの2つだけ。身長・体重・活動量は目標 kcal を
    // 出すための入力で、出した目標そのものを保存しているので持たない。
    // 既にある行は null のまま(基準値が出せないので、画面が入力を促す)。
    version: 3,
    sql: `
      ALTER TABLE profiles ADD COLUMN sex TEXT;
      ALTER TABLE profiles ADD COLUMN age INTEGER;
    `,
  },
  {
    // 目的(ようこそ画面の3択。#135)。目標 kcal を出すための入力だが、出した目標を
    // 保存しているだけでは「何を目指していたか」が読み戻せない。からだのこと画面を
    // 開き直したときに3択の選択が失われ、保存し直すと目標が黙って変わるのを避ける。
    version: 4,
    sql: `
      ALTER TABLE profiles ADD COLUMN goal TEXT;
    `,
  },
  {
    // 身長・体重・活動量(#135)。目標 kcal を出すための入力だが、保存しないと
    // 設定の「からだのこと」を開き直したときに既定値(165cm・58kg・ふつう)が出て、
    // 何も変えずに保存しただけで目標が置き換わる。出した目標だけを保存する設計では
    // 画面が意味を成さないので、入力も残す。列を足す前に保存された行は null。
    version: 5,
    sql: `
      ALTER TABLE profiles ADD COLUMN height_cm INTEGER;
      ALTER TABLE profiles ADD COLUMN weight_kg REAL;
      ALTER TABLE profiles ADD COLUMN activity TEXT;
    `,
  },
  {
    // 家にあるもの(パントリー)。買うたびに行が増え、レシピで使うたびに残量が減る。
    // 買ったときの量を別に持つのは、残量を割合で出すため(調味料の20%判定)。
    // `active` は家族ぶんのプロフィールのうち、いま献立を組んでいる1人(#134)。
    version: 6,
    sql: `
      ALTER TABLE profiles ADD COLUMN active INTEGER NOT NULL DEFAULT 0;
      UPDATE profiles SET active = 1 WHERE id = (SELECT MIN(id) FROM profiles);

      CREATE TABLE pantry_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        quantity REAL NOT NULL,
        purchased REAL NOT NULL,
        unit TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `,
  },
];

/**
 * 未適用のマイグレーションを順に流し、適用後の版を返す。
 * 1 件ごとにトランザクションを切り、途中で失敗したらその 1 件を巻き戻す。
 */
export async function migrateAppDb(
  db: SqlRunner,
  migrations: readonly Migration[] = appMigrations,
): Promise<number> {
  const current = await readVersion(db);
  const pending = migrations.filter((migration) => migration.version > current);

  for (const migration of pending) {
    await db.execAsync('BEGIN');
    try {
      await db.execAsync(migration.sql);
      // `PRAGMA user_version` は値をバインドできない。埋まるのは上の定義にある
      // 番号だけで、外から来た値は入らない。
      await db.execAsync(`PRAGMA user_version = ${migration.version}`);
      await db.execAsync('COMMIT');
    } catch (error) {
      await db.execAsync('ROLLBACK');
      throw error;
    }
  }

  return pending.at(-1)?.version ?? current;
}

async function readVersion(db: SqlRunner): Promise<number> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  return row?.user_version ?? 0;
}
