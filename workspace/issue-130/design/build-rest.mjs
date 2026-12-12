import { board, render } from './kit.mjs';
import { nutritionToday, nutritionWeek } from './scr-nutrition.mjs';
import { shopping, rangeSelect, pantry } from './scr-shopping.mjs';
import { profiles, targets, settings } from './scr-people.mjs';
render(board({index:'05 / 10', title:'栄養 ・ もっと多くの栄養', sub:'PFC もビタミン・ミネラルも、基準値と並べて出す。足りないものが見えるように。', left:{label:'⑧ 栄養（今日）', sub:'リングと PFC、その下にビタミンとミネラル。', body:nutritionToday()}, right:{label:'⑨ 栄養（今週）', sub:'1日ではなく7日で見る。塩は赤にしない。', body:nutritionWeek()}}), '05-nutrition', 860);
render(board({index:'06 / 10', title:'買い物 ・ 範囲選択', sub:'売り場ごとに並べる。買い物に出すのは、調味料の残りが20%を切ったときだけ。', left:{label:'⑩ 買い物リスト', sub:'売り場ごと。調味料は畳んで1行。', body:shopping(), tab:'買い物'}, right:{label:'⑪ 範囲を選ぶ', sub:'長押しのまま指を動かして伸ばす。', body:rangeSelect()}}), '06-shopping-range', 860);
render(board({index:'07 / 10', title:'家にあるもの ・ 家族', sub:'残量と期限は推定。通知はせず、買い物リストに1行だけ出す。', left:{label:'⑫ 家にあるもの', sub:'期限が近い順に並べ、色で示す。通知はしない。', body:pantry(), tab:'買い物'}, right:{label:'⑬ プロフィール', sub:'人が変われば、献立も買い物も変わる。', body:profiles()}}), '07-pantry-profiles', 860);
render(board({index:'08 / 10', title:'からだのこと ・ 設定', sub:'目安はアプリが計算する。アカウントは Google ひとつ。画面に出るのは、からだのことと削除だけ。', left:{label:'⑭ からだのこと（2/2）', sub:'目標と身体情報から目安を出し、数値でも直せる。', body:targets()}, right:{label:'③ 設定・アカウント', sub:'Google と、からだのこと。復元の画面はない。', body:settings(), tab:'設定'}}), '08-targets-settings', 860);
