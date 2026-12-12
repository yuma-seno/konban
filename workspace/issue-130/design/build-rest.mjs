import { board, render } from './kit.mjs';
import { nutritionToday, nutritionWeek } from './scr-nutrition.mjs';
import { shopping, rangeSelect, pantry } from './scr-shopping.mjs';
import { profiles, targets, settings } from './scr-people.mjs';
render(board({index:'05 / 10', title:'栄養 ・ もっと多くの栄養', sub:'PFC は毎日。ビタミン・ミネラルは、データが揃ってから嘘をつかずに出す。', left:{label:'⑧ 栄養（今日）', sub:'リングと PFC、その下に群で並べる。', body:nutritionToday()}, right:{label:'⑨ 栄養（今週）', sub:'1日ではなく7日で見る。塩は赤にしない。', body:nutritionWeek()}}), '05-nutrition', 860);
render(board({index:'06 / 10', title:'買い物 ・ 範囲選択', sub:'売り場ごとに並べる。切れそうなものは、リストの上に1行だけ。', left:{label:'⑩ 買い物リスト', sub:'売り場ごと。調味料は畳んで1行。', body:shopping(), tab:'買い物'}, right:{label:'⑪ 範囲を選ぶ', sub:'長押しのまま指を動かして伸ばす。', body:rangeSelect()}}), '06-shopping-range', 860);
render(board({index:'07 / 10', title:'家にあるもの ・ 家族', sub:'残量は推定。アラートは出さず、買い物リストに1行だけ出す。', left:{label:'⑫ 家にあるもの', sub:'残りはレシピの使用量から。通知はしない。', body:pantry(), tab:'買い物'}, right:{label:'⑬ プロフィール', sub:'人が変われば、献立も買い物も変わる。', body:profiles()}}), '07-pantry-profiles', 860);
render(board({index:'08 / 10', title:'からだのこと ・ 設定', sub:'目安はアプリが計算する。アカウントは Google ひとつで、同期と削除だけ。', left:{label:'⑭ からだのこと', sub:'身体情報から目安を出し、数値でも直せる。', body:targets()}, right:{label:'③ 設定・アカウント', sub:'Google、同期、削除。復元の画面はない。', body:settings(), tab:'設定'}}), '08-targets-settings', 860);
