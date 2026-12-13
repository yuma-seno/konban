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
import type { MealSlot, NutritionTargets } from '../solver/types';

/** 同期の単位。競合もこの単位で解く。 */
export const SECTION_KEYS = ['profile', 'plans', 'shopping', 'pantry'] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

/** 初回に選ぶ目標(痩せたい／健康でいたい／体を鍛えたい)。 */
export type Goal = 'lose' | 'keep' | 'build';
/** 身体活動の量。1日の目安の計算に使う。 */
export type Activity = 'low' | 'normal' | 'high';
export type Sex = 'female' | 'male' | 'other';

/** 家族の1人。本人も `relation: 'self'` で同じ配列に入れる。 */
export interface Member {
  id: string;
  name: string;
  relation: 'self' | 'family';
  age: number | null;
  sex: Sex | null;
  heightCm: number | null;
  weightKg: number | null;
  activity: Activity | null;
  /** 避けたい食材・アレルギー。 */
  avoidTags: string[];
  /** 1食の調理時間の上限(分)。制限しないときは null。 */
  maxPrepMin: number | null;
}

/** プロフィールと家族、本人の目標。 */
export interface ProfileSection {
  members: Member[];
  /** 本人の目標。未設定なら null。 */
  goal: Goal | null;
  /** 本人の1日の目安。計算した結果を持ち、画面は計算しない。 */
  targets: NutritionTargets | null;
}

/** 保存した献立の1食。`label` は外食などの申告名で、レシピの食事は null。 */
export type SavedMeal = MealSlot & { label: string | null };

/** 保存した献立。 */
export interface SavedPlan {
  id: string;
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
  id: string;
  name: string;
  /** 残量(g)。推定値なので確定値ではない。分からなければ null。 */
  amountG: number | null;
  /** 消費期限(YYYY-MM-DD)。分からなければ null。 */
  expiresOn: string | null;
}

/** 家にあるもの。 */
export interface PantrySection {
  items: PantryItem[];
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

/** この層が書く文書の版。 */
export const DOCUMENT_VERSION = 1;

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
      profile: emptySection<ProfileSection>({ members: [], goal: null, targets: null }),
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
