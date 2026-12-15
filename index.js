/**
 * アプリの入口(#204)。
 *
 * `main` を `expo-router/entry` にすると、バンドルの評価中に投げたときに React が
 * 1度も描かれず、白い画面のまま何も出ない。ガードを先に置いてから入口を読む。
 */
import { installStartupGuard, loadAppEntry } from './src/startup/guard';

installStartupGuard();
loadAppEntry();
