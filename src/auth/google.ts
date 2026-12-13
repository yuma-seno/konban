/**
 * Google サインイン(#135、ようこそ画面の「Googleで続ける」)。
 *
 * **これはスタブです。** データ層(#132)が入るまで、通信もトークンの保存もせず、
 * 固定のアカウントを返す。画面はこのインターフェース越しにしか触らないので、
 * 本物を入れるときに差し替えるのはこのファイルだけで済む。
 *
 * スタブが返すアカウントは端末のメモリにしか無い。アプリを終了すると消える。
 */
export interface GoogleAccount {
  /** 表示に使う名前。プロフィールの初期値になる。 */
  name: string;
  email: string;
}

/** 本物が入るまでの仮のアカウント。名前はデザイン 02-start に合わせてある。 */
const STUB_ACCOUNT: GoogleAccount = { name: 'ゆうま', email: 'yuma@example.com' };

let signedIn: GoogleAccount | null = null;

/**
 * サインインする。本物では Google の同意画面を開き、取り消されたら null を返す。
 * スタブは常に成功するので、画面の「取り消し」の道はまだ通らない。
 */
export async function signInWithGoogle(): Promise<GoogleAccount> {
  signedIn = STUB_ACCOUNT;
  return STUB_ACCOUNT;
}

/** いまサインインしているアカウント。まだなら null。 */
export function currentAccount(): GoogleAccount | null {
  return signedIn;
}

/** サインアウト。スタブはメモリを消すだけ。 */
export function signOutOfGoogle(): void {
  signedIn = null;
}
