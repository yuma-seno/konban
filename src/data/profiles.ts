/**
 * プロフィールの読み書き(決定文書 §1・§2)。
 *
 * 保存する形(`ProfileInput`)と読み出した形(`StoredProfile`)を分けてある。id と
 * 作成日時はデータ層が決めるので、保存する側は渡さない。エンジンが受け取る
 * `NutritionProfile` への変換は `toNutritionProfile` の1か所だけに置き、
 * 避けたいタグや調理時間の上限を呼び出し側が渡し忘れないようにする。
 */
import type { Activity, Goal, Sex } from '../profile/estimate';
import type { NutritionProfile, NutritionTargets } from '../solver/types';
import type { AppData } from './app';
import type { Member } from './document';

/** 保存するプロフィール。 */
export interface ProfileInput {
  name: string;
  /** 1日あたりの目標。 */
  targets: NutritionTargets;
  /** 避けたい食材・アレルギー。省略時は空。 */
  avoidTags?: readonly string[];
  /** 1食の調理時間の上限(分)。省略時は制限なし。 */
  maxPrepMin?: number;
  /** 性別と年齢。ビタミン・ミネラルの基準値を引くのに使う(#135)。 */
  sex?: Sex;
  age?: number;
  /** 目的。省略時は null(目標は渡された値をそのまま使う)。 */
  goal?: Goal;
  /** からだのこと。身長・体重・活動量。省略時は null。 */
  heightCm?: number;
  weightKg?: number;
  activity?: Activity;
}

/** 保存済みのプロフィール。文書の `Member` から、目標を必ず持つ形に絞ったもの。 */
export interface StoredProfile {
  id: string;
  name: string;
  targets: NutritionTargets;
  avoidTags: string[];
  maxPrepMin: number | null;
  /** いま献立を組んでいる相手か。 */
  active: boolean;
  /** 未入力なら null(基準値を引けない)。 */
  sex: Sex | null;
  age: number | null;
  goal: Goal | null;
  heightCm: number | null;
  weightKg: number | null;
  activity: Activity | null;
  createdAt: string;
}

/**
 * プロフィールを追加し、その id を返す。
 *
 * 最初の1人は、そのまま献立を組む相手にする。2人目以降は、選んだときに切り替える
 * (`setActiveProfile`)。
 */
export async function saveProfile(data: AppData, input: ProfileInput): Promise<string> {
  const members = await membersOf(data);
  const member: Member = {
    id: data.newId(),
    ...fieldsOf(input),
    // 1件目が本人、あとから足した人は家族(`src/data/index.ts` の移行方針と同じ)。
    relation: members.length === 0 ? 'self' : 'family',
    // 献立を組む相手は1人だけ。まだ誰も選んでいなければ、この人を選ぶ。
    active: !members.some((saved) => saved.active),
    createdAt: data.now(),
  };
  await data.write('profile', { members: [...members, member] });
  return member.id;
}

/**
 * 保存してあるプロフィールを書き換える。人を増やさない(親 Issue §3.1 の編集)。
 *
 * `saveProfile` は常に追加なので、編集のたびに呼ぶと人数ぶん増えていく。編集は
 * 既存の1人を書き換えると決めてあるので、2回目以降の保存はこちらを通す。
 * `createdAt` と「献立を組む相手か」は変えない(編集で並び順と選択が変わらない)。
 */
export async function updateProfile(
  data: AppData,
  profileId: string,
  input: ProfileInput,
): Promise<void> {
  const members = await membersOf(data);
  const next = members.map((member) =>
    member.id === profileId ? { ...member, ...fieldsOf(input) } : member,
  );
  await data.write('profile', { members: next });
}

/** 保存してあるプロフィールを、保存した順に返す。 */
export async function listProfiles(data: AppData): Promise<StoredProfile[]> {
  const members = await membersOf(data);
  return members.flatMap((member) => {
    const profile = toStoredProfile(member);
    return profile === null ? [] : [profile];
  });
}

/** 1人読み出す。見つからなければ null。 */
export async function loadProfile(data: AppData, profileId: string): Promise<StoredProfile | null> {
  const member = (await membersOf(data)).find((saved) => saved.id === profileId);
  return member === undefined ? null : toStoredProfile(member);
}

/** 献立を組む相手。誰も選んでいなければ先頭の1人。 */
export async function loadActiveProfile(data: AppData): Promise<StoredProfile | null> {
  const members = await membersOf(data);
  const chosen = members.find((member) => member.active) ?? members[0];
  return chosen === undefined ? null : toStoredProfile(chosen);
}

/** 選んだ1人だけを「献立を組む相手」にする。 */
export async function setActiveProfile(data: AppData, profileId: string): Promise<void> {
  const members = await membersOf(data);
  const next = members.map((member) => ({ ...member, active: member.id === profileId }));
  await data.write('profile', { members: next });
}

/** エンジンに渡す形へ変換する。 */
export function toNutritionProfile(profile: StoredProfile): NutritionProfile {
  return {
    targets: { ...profile.targets },
    avoidTags: [...profile.avoidTags],
    // 制限なしは「指定しない」で表す(エンジンは undefined を無制限として扱う)。
    ...(profile.maxPrepMin === null ? {} : { maxPrepMin: profile.maxPrepMin }),
  };
}

async function membersOf(data: AppData): Promise<Member[]> {
  return (await data.read()).sections.profile.value.members;
}

/** 画面が聞く項目だけを `Member` の形に揃える。足りない項目は null(未入力)。 */
function fieldsOf(input: ProfileInput): Omit<Member, 'id' | 'relation' | 'active' | 'createdAt'> {
  return {
    name: input.name,
    age: input.age ?? null,
    sex: input.sex ?? null,
    heightCm: input.heightCm ?? null,
    weightKg: input.weightKg ?? null,
    activity: input.activity ?? null,
    goal: input.goal ?? null,
    targets: { ...input.targets },
    avoidTags: [...(input.avoidTags ?? [])],
    maxPrepMin: input.maxPrepMin ?? null,
  };
}

/**
 * 文書の1人を画面の形にする。目標をまだ持たない人は null。
 *
 * 目標の無い `Member` は献立を組めない(エンジンは1日の目安を要求する)ので、
 * 一覧にも選択にも出さない。画面から作るプロフィールは必ず目標を持つため、
 * この道を通るのは文書を手で書いたときだけ。
 */
function toStoredProfile(member: Member): StoredProfile | null {
  if (member.targets === null) return null;
  return {
    active: member.active,
    id: member.id,
    name: member.name,
    targets: { ...member.targets },
    avoidTags: [...member.avoidTags],
    maxPrepMin: member.maxPrepMin,
    // 画面は男女の2択しか作らない(`estimate.ts` の `Sex`)。文書にだけありうる
    // `'other'` は「選ばれていない」として返す。
    sex: member.sex === 'other' ? null : member.sex,
    age: member.age,
    goal: member.goal,
    heightCm: member.heightCm,
    weightKg: member.weightKg,
    activity: member.activity,
    createdAt: member.createdAt,
  };
}
