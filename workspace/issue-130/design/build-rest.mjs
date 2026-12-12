import { board, render } from './kit.mjs';
import { nutritionToday, nutritionWeek } from './scr-nutrition.mjs';
import { shopping, rangeSelect, pantry } from './scr-shopping.mjs';
import { profiles, targets, settings } from './scr-people.mjs';
render(board({index:'05 / 10', title:'栄養 ・ もっと多くの栄養', sub:'PFC は毎日。ビタミン・ミネラルは、データが揃ってから嘘をつかずに出す。', left:{label:'⑧ 栄養（今日）', sub:'リングと PFC、その下に群で並べる。', body:nutritionToday()}, right:{label:'⑨ 栄養（今週）', sub:'1日ではなく7日で見る。塩は赤にしない。', body:nutritionWeek()}}), '05-nutrition', 860);
render(board({index:'06 / 10', title:'買い物 ・ 範囲選択', sub:'範囲はカレンダーの長押しで選ぶ。調味料と常備品は最初から外れている。', left:{label:'⑩ 買い物リスト', sub:'売り場ごと。調味料は畳んで1行。', body:shopping(), tab:'買い物'}, right:{label:'⑪ 範囲を選ぶ', sub:'長押しのまま指を動かして伸ばす。', body:rangeSelect()}}), '06-shopping-range', 860);
render(board({index:'07 / 10', title:'家にあるもの ・ 家族', sub:'買ったものは家に帰る。プロフィールはアカウントの中に複数持つ。', left:{label:'⑫ 家にあるもの', sub:'ここに入れたものは、買い物から消える。', body:pantry(), tab:'買い物'}, right:{label:'⑬ プロフィール', sub:'人が変われば、目標も献立も変わる。', body:profiles()}}), '07-pantry-profiles', 860);
render(board({index:'08 / 10', title:'目標 ・ 設定', sub:'かんたんと数値の2モード。アカウントはパスキーと1つのバックアップ。', left:{label:'⑭ 目標を決める', sub:'身体情報から目安を出し、数値でも直せる。', body:targets()}, right:{label:'③ 設定・アカウント', sub:'パスキー、復元、削除。台帳は持たない。', body:settings(), tab:'設定'}}), '08-targets-settings', 860);
