/**
 * データ層のテストで使う差し替え。
 *
 * 端末のファイル・鍵置き場・Drive をメモリで満たす。`src/db/testing.ts` と同じ
 * 考え方で、判断をテストできる側に寄せてある。
 */
import type { TokenStorage } from './auth';
import type { DriveFileStore } from './drive';
import type { TextFile } from './localCache';
import type { PantryItem, PlansSection, ProfileSection } from './document';

/** 読み書きに時間がかかる状況を作る。並行した呼び出しの窓を広げる。 */
function wait(ms: number): Promise<void> {
  return ms <= 0 ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, ms));
}

/** 更新時刻の目安。テストの中ではこの2つで新旧を作る。 */
export const EARLIER = '2026-01-01T00:00:00.000Z';
export const LATER = '2026-01-02T00:00:00.000Z';

/** 端末のファイルの代わり。 */
export function memoryFile(
  initial: string | null = null,
  delayMs = 0,
): TextFile & { content: string | null } {
  const file = {
    content: initial,
    async read() {
      await wait(delayMs);
      return file.content;
    },
    async write(text: string) {
      await wait(delayMs);
      file.content = text;
    },
    async remove() {
      await wait(delayMs);
      file.content = null;
    },
  };
  return file;
}

/** 鍵置き場の代わり。 */
export function memoryTokenStorage(
  initial: string | null = null,
): TokenStorage & { content: string | null } {
  const storage = {
    content: initial,
    async read() {
      return storage.content;
    },
    async write(text: string) {
      storage.content = text;
    },
    async remove() {
      storage.content = null;
    },
  };
  return storage;
}

/** Drive のファイルの代わり。書いた回数と中身を見られる。 */
export type MemoryDrive = DriveFileStore & {
  /** いま置いてある中身。 */
  content: string | null;
  /** 書いた内容(古い順)。 */
  writes: string[];
  /** 消した回数。 */
  removes: number;
  /** 覚えていた id を忘れた回数。 */
  forgets: number;
  /** null でなければ、次の呼び出しはこれを投げる(通信できない状況)。 */
  failure: Error | null;
};

export function memoryDrive(initial: string | null = null, delayMs = 0): MemoryDrive {
  const drive: MemoryDrive = {
    content: initial,
    writes: [],
    removes: 0,
    forgets: 0,
    failure: null,
    async read() {
      if (drive.failure !== null) throw drive.failure;
      await wait(delayMs);
      return drive.content === null ? { status: 'missing' } : { status: 'ok', text: drive.content };
    },
    async write(text) {
      if (drive.failure !== null) throw drive.failure;
      await wait(delayMs);
      drive.content = text;
      drive.writes.push(text);
    },
    async remove() {
      if (drive.failure !== null) throw drive.failure;
      await wait(delayMs);
      drive.content = null;
      drive.removes += 1;
    },
    forget() {
      drive.forgets += 1;
    },
  };
  return drive;
}

/** テスト用の id 採番。呼ぶたびに違う値を返す。 */
export function sequentialIds(prefix = 'id'): () => string {
  let issued = 0;
  return () => `${prefix}-${(issued += 1)}`;
}

/** テスト用のプロフィール。中身の意味は画面群の issue が決めるので、形だけ作る。 */
export function sampleProfile(name: string): ProfileSection {
  return {
    members: [
      {
        id: 'member-1',
        name,
        relation: 'self',
        age: 34,
        sex: 'female',
        heightCm: 160,
        weightKg: 55,
        activity: 'normal',
        goal: 'maintain',
        targets: { kcal: 1900, proteinG: 65, fatG: 55, carbsG: 260 },
        avoidTags: [],
        maxPrepMin: null,
        active: true,
        createdAt: EARLIER,
      },
    ],
  };
}

/** テスト用の献立。1食はレシピの食事で、`profileId` は `sampleProfile` の本人を指す。 */
export function samplePlans(startDate: string): PlansSection {
  return {
    plans: [
      {
        id: 'plan-1',
        profileId: 'member-1',
        startDate,
        days: 1,
        createdAt: EARLIER,
        meals: [
          {
            date: startDate,
            mealType: 'breakfast',
            recipeId: 'recipe-1',
            name: 'ごはんと味噌汁',
            nutrition: { kcal: 400, proteinG: 15, fatG: 8, carbsG: 65 },
            fixed: false,
            label: null,
          },
        ],
      },
    ],
  };
}

/** テスト用のパントリー1品。 */
export function samplePantry(name: string): PantryItem[] {
  return [
    {
      id: `pantry-${name}`,
      name,
      quantity: 200,
      purchased: 200,
      unit: 'g',
      expiresAt: '2026-01-05',
    },
  ];
}
