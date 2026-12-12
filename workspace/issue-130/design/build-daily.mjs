import { board, render } from './kit.mjs';
import { home, calendar, day, declareSheet } from './scr-daily.mjs';
render(board({ index:'03 / 10', title:'今日 ・ 月間', sub:'起動して最初に開くのは「今日」。数字を出さず、今日使うものと3食だけを置く。', left:{label:'④ 今日', sub:'カードは「今日中に使うもの」。3食は行で見せる。目標も残りも出さない。', body:home(), tab:'今日'}, right:{label:'⑤ 月間カレンダー', sub:'日付を長押しすると、買い物の範囲選択になる。', body:calendar(), tab:'献立'} }), '03-today-calendar', 860);
render(board({ index:'04 / 10', title:'申告 ・ 1日詳細', sub:'申告は検索1本。記録すると、その場で献立を組み直す。', left:{label:'⑦ 申告シート', sub:'経路は2つ。検索欄の下に、ずっと「概算で大丈夫」と書く。', body:declareSheet()}, right:{label:'⑥ 1日詳細（記録後）', sub:'記録したら、献立と買い物がその場で変わる。', body:day()} }), '04-day-declare', 860);
