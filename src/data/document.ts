/**
 * 同期するユーザーデータの形。
 *
 * Drive の `appDataFolder` に置く JSON 1ファイルの中身。プロフィール・献立・買い物・
 * パントリーの4つをセクションとして持ち、セクションごとに更新時刻を持つ。端末と
 * クラウドで食い違ったときは、この更新時刻でセクション単位に新しいほうを残す
 * (`merge.ts`)。全体をまとめて上書きしないための土台がここ。
 *
 * 項目そのものの意味は画面群の issue が決める。ここが決めるのは「1ファイルにどの
 * 単位で入れるか」と「競合をどの単位で解くか」だけ。項目を変えたら
 * `DOCUMENT_VERSION` を上げる(古い版は読めないものとして扱い、上書きしない)。
 *
 * 平文の JSON で、暗号化はしない(`designs/130/docs/handoff.md` の方針)。
 */
import type { PantryUnit } from '../pantry/items';
import type { Activity, Goal } from '../profile/estimate';
import type { MealSlot, NutritionTargets } from '../solver/types';

/**
 * 目的と身体活動の語彙は、目標の計算(`profile/estimate.ts`)と同じものを使う。この層で
 * 定義し直すと片方だけ値が変わり、保存した値がそのまま計算に通らなくなる。
 */
export type { Activity, Goal };

/** 同期の単位。競合もこの単位で解く。 */
export const SECTION_KEYS = ['profile', 'plans', 'shopping', 'pantry'] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

/**
 * この文書に置く識別子。すべて文字列の UUID。
 *
 * 数値の autoincrement を端末をまたいで使わない理由: 2台の端末が同じ数値 id を採番すると
 * (どちらでも最初のプロフィールが id 1 になる)、同期はセクション単位で負けた側の値を
 * 丸ごと捨てる(`merge.ts`)ため、**片方の端末の献立が、もう片方の端末のプロフィールを
 * 指す**。行が消えるより気づきにくい壊れ方をする。採番が重ならなければこの食い違いは
 * 起きない。
 *
 * 値を作るのは端末側で、`newId` として注入する(`now` と同じ)。この文書を扱う純粋な
 * モジュールは採番そのものを持たない — 端末の UUID 生成は `expo-modules-core` にあり、
 * `globalThis.expo` の無い環境(テスト)では呼ぶと例外になるため。
 */
export type Id = string;

/** 性別。目標の計算(`profile/estimate.ts`)は男女の2つだけを扱う。 */
export type Sex = 'female' | 'male' | 'other';

/** 家族の1人。本人も `relation: 'self'` で同じ配列に入れる。 */
export interface Member {
  id: Id;
  name: string;
  relation: 'self' | 'family';
  age: number | null;
  sex: Sex | null;
  heightCm: number | null;
  weightKg: number | null;
  activity: Activity | null;
  /** 目的。目標を出した入力でもあるので、選んだ3択をそのまま残す。 */
  goal: Goal | null;
  /** 1日の目安。計算した結果を持ち、画面は計算しない。 */
  targets: NutritionTargets | null;
  /** 避けたい食材・アレルギー。 */
  avoidTags: string[];
  /** 1食の調理時間の上限(分)。制限しないときは null。 */
  maxPrepMin: number | null;
  /**
   * いま献立を組んでいる相手。家族ぶん複数あっても、画面が見ているのは1人だけ。
   * どれも false なら先頭の人を使う。
   */
  active: boolean;
  /** 作った時刻(ISO 8601)。 */
  createdAt: string;
}

/** プロフィールと家族。目標は人ごとに `Member` が持つ。 */
export interface ProfileSection {
  members: Member[];
}

/** 保存した献立の1食。`label` は外食などの申告名で、レシピの食事は null。 */
export type SavedMeal = MealSlot & { label: string | null };

/**
 * 保存した献立。
 *
 * 日ごとの目標(持ち越し補正つき)と `warnings` は持たない。どちらも解き直しで決まる
 * 値で、保存すると献立を開き直したときに古い補正が残る。
 */
export interface SavedPlan {
  id: Id;
  /** どのプロフィールの献立か(`Member.id`)。 */
  profileId: Id;
  /** 期間の初日(YYYY-MM-DD)。 */
  startDate: string;
  days: number;
  createdAt: string;
  meals: SavedMeal[];
}

/** 保存した献立。 */
export interface PlansSection {
  plans: SavedPlan[];
}

/** 買い物リストの状態。 */
export interface ShoppingSection {
  /** 選んでいる範囲(両端を含む)。null なら既定(今日からその週の日曜)。 */
  range: { from: string; to: string } | null;
  /** 買い終えた食材。キーは食材名。 */
  purchased: Record<string, boolean>;
}

/** 家にあるもの1品。 */
export interface PantryItem {
  id: Id;
  name: string;
  /** いまある量。 */
  quantity: number;
  /** 買ったときの量。残量の割合はこの値に対する比。 */
  purchased: number;
  /** いまある量の単位。レシピから戻したものは g。 */
  unit: PantryUnit;
  /** 消費期限(YYYY-MM-DD)。 */
  expiresAt: string;
}

/** 家にあるもの。 */
export interface PantrySection {
  items: PantryItem[];
  /** 基本の調味料を一度入れたか。入れ直さないための印で、消した調味料を戻さない。 */
  condimentsSeeded?: boolean;
}

/** セクションの値の対応。 */
export type SectionValues = {
  profile: ProfileSection;
  plans: PlansSection;
  shopping: ShoppingSection;
  pantry: PantrySection;
};

/** セクション1つ。更新時刻は ISO 8601(UTC)。 */
export interface Section<T> {
  updatedAt: string;
  value: T;
}

/**
 * この層が書く文書の版。
 *
 * 文書の形を変えたら上げる。版が違う文書は `parseUserData` が読めないものとして
 * 捨て、同期先のファイルも上書きしない(古いアプリが新しい形を壊さない)。
 */
export const DOCUMENT_VERSION = 2;

/** Drive に置く JSON 1ファイルの中身。 */
export type UserData = {
  version: typeof DOCUMENT_VERSION;
  sections: { [K in SectionKey]: Section<SectionValues[K]> };
};

/**
 * まだ何も書いていないセクションの更新時刻。
 *
 * 1970 年にしてあるので、空のセクションは同期先のどんな値にも負ける。初めて
 * サインインした端末の空が、クラウドにある値を消すことはない。
 */
export const EMPTY_UPDATED_AT = '1970-01-01T00:00:00.000Z';

/** セクション1つを空にする。 */
function emptySection<T>(value: T): Section<T> {
  return { updatedAt: EMPTY_UPDATED_AT, value };
}

/** 何も入っていない文書。 */
export function emptyUserData(): UserData {
  return {
    version: DOCUMENT_VERSION,
    sections: {
      profile: emptySection<ProfileSection>({ members: [] }),
      plans: emptySection<PlansSection>({ plans: [] }),
      shopping: emptySection<ShoppingSection>({ range: null, purchased: {} }),
      pantry: emptySection<PantrySection>({ items: [] }),
    },
  };
}

/**
 * 1セクションだけ書き換えた文書を返す。元の文書は変えない。
 *
 * 更新時刻を渡すのは、時刻を決めるのが呼び出し側(端末の時計)だから。テストが
 * 時刻を固定できる。
 */
export function updateSection<K extends SectionKey>(
  data: UserData,
  key: K,
  value: SectionValues[K],
  updatedAt: string,
): UserData {
  return {
    ...data,
    sections: { ...data.sections, [key]: { updatedAt, value } },
  };
}

/**
 * 保存されていた JSON を文書に戻す。読めなければ null。
 *
 * 見るのは入れ物だけ(版・4つのセクション・更新時刻)。セクションの中身はこの層が
 * 書いたものしか入らない前提で、深くは検査しない。読めないものを null で返すのは、
 * 呼び出し側が「同期先のファイルを上書きしない」判断をするため。
 */
export function parseUserData(text: string): UserData | null {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(value) || value.version !== DOCUMENT_VERSION) return null;

  const sections = value.sections;
  if (!isRecord(sections)) return null;
  for (const key of SECTION_KEYS) {
    const section = sections[key];
    if (!isRecord(section)) return null;
    if (typeof section.updatedAt !== 'string' || Number.isNaN(Date.parse(section.updatedAt))) {
      return null;
    }
    if (!isRecord(section.value)) return null;
  }

  return value as UserData;
}

/** 文書を JSON にする。 */
export function serializeUserData(data: UserData): string {
  return JSON.stringify(data);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
