// eas.json を @expo/eas-json(28.2.0)で解決し、production が両プラットフォームで
// ストア提出の形になることを確かめる。リポジトリには置かない(この run の証拠)。
import { EasJsonAccessor, EasJsonUtils, Platform } from '@expo/eas-json';

const projectDir = process.argv[2];
const accessor = EasJsonAccessor.fromProjectPath(projectDir);
const show = (label, value) => console.log(label, JSON.stringify(value));

let failed = 0;
const check = (ok, label, detail) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail === undefined ? '' : ` -- ${JSON.stringify(detail)}`}`);
  if (!ok) failed += 1;
};

// --- build ---
const android = await EasJsonUtils.getBuildProfileAsync(accessor, Platform.ANDROID, 'production');
const ios = await EasJsonUtils.getBuildProfileAsync(accessor, Platform.IOS, 'production');
const previewAndroid = await EasJsonUtils.getBuildProfileAsync(accessor, Platform.ANDROID, 'preview');
const previewIos = await EasJsonUtils.getBuildProfileAsync(accessor, Platform.IOS, 'preview');

show('android production:', android);
show('ios production:', ios);

check(android.distribution === 'store', 'android production はストア配布', android.distribution);
check(android.buildType === 'app-bundle', 'android production は AAB', android.buildType);
check(ios.distribution === 'store', 'ios production はストア配布', ios.distribution);
check(ios.simulator === false, 'ios production はシミュレータ向けではない', ios.simulator);
check(previewAndroid.buildType === 'apk', 'preview は APK のまま', previewAndroid.buildType);
check(previewIos.simulator === true, 'preview はシミュレータ向けのまま', previewIos.simulator);

// --- submit(環境変数を置いた状態)---
process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH = '/tmp/keys/google.json';
process.env.ASC_API_KEY_PATH = '/tmp/keys/AuthKey.p8';
process.env.ASC_API_KEY_ID = 'AB32CZE81F';
process.env.ASC_API_KEY_ISSUER_ID = 'f9675cff-f45d-4116-bd2c-2372142cee09';

const submitAndroid = await EasJsonUtils.getSubmitProfileAsync(accessor, Platform.ANDROID, 'production');
const submitIos = await EasJsonUtils.getSubmitProfileAsync(accessor, Platform.IOS, 'production');
show('submit android production:', submitAndroid);
show('submit ios production:', submitIos);

check(submitAndroid.serviceAccountKeyPath === '/tmp/keys/google.json', 'android 提出のキーは $ から展開される', submitAndroid.serviceAccountKeyPath);
check(submitAndroid.track === 'internal', 'android 提出は内部テストのトラック', submitAndroid.track);
check(submitIos.ascApiKeyPath === '/tmp/keys/AuthKey.p8', 'ios 提出の .p8 は $ から展開される', submitIos.ascApiKeyPath);
check(submitIos.ascApiKeyId === 'AB32CZE81F', 'ios 提出の key id は $ から展開される', submitIos.ascApiKeyId);
check(submitIos.ascApiKeyIssuerId === 'f9675cff-f45d-4116-bd2c-2372142cee09', 'ios 提出の issuer id は $ から展開される', submitIos.ascApiKeyIssuerId);

// --- `ios.distribution`(プラットフォーム下)を書いたときに何が起きるか ---
const wrong = EasJsonAccessor.fromRawString(
  JSON.stringify({ build: { production: { ios: { distribution: 'store', simulator: false } } } })
);
const lifted = await EasJsonUtils.getBuildProfileAsync(wrong, Platform.IOS, 'production');
const liftedAndroid = await EasJsonUtils.getBuildProfileAsync(wrong, Platform.ANDROID, 'production');
show('ios 下に書いた distribution を解決した結果(ios):', lifted);
show('ios 下に書いた distribution を解決した結果(android):', liftedAndroid);
check(
  lifted.distribution === 'store' && liftedAndroid.distribution === 'store',
  'プラットフォーム下の distribution はエラーにならず、プロファイル全体に効く',
  [lifted.distribution, liftedAndroid.distribution]
);

// --- 未知のキー全般が弾かれること(解決が歯を持つ証拠)---
const typo = EasJsonAccessor.fromRawString(JSON.stringify({ build: { production: { android: { buildTyep: 'app-bundle' } } } }));
let typoThrew = null;
try {
  await EasJsonUtils.getBuildProfileAsync(typo, Platform.ANDROID, 'production');
} catch (err) {
  typoThrew = String(err.message ?? err);
}
check(typoThrew !== null, 'キーの綴り違いは解決時に落ちる', typoThrew);

console.log(failed === 0 ? 'ALL OK' : `${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
