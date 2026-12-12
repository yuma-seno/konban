import { board, render } from './kit.mjs';
import { home, calendar, day, declareSheet } from './scr-daily.mjs';
render(board({ index:'03 / 10', title:'今日 ・ 月間', sub:'起動して最初に開くのは「今日」。目標は出さず、残りと3食だけを置く。', left:{label:'④ 今日', sub:'残り kcal と3食。目標はどこにも出さない。', body:home(), tab:'今日'}, right:{label:'⑤ 月間カレンダー', sub:'日付を長押しすると、買い物の範囲選択になる。', body:calendar(), tab:'献立'} }), '03-today-calendar', 860);
render(board({ index:'04 / 10', title:'申告 ・ 1日詳細', sub:'申告は検索1本。記録すると、買い物が済んでいない日だけを組み直す。', left:{label:'⑦ 申告シート', sub:'経路は2つ。検索欄の下に、概算で大丈夫と書く。', body:declareSheet()}, right:{label:'⑥ 1日詳細（記録後）', sub:'明日以降を組み直し、買い物済みの日はそのまま。', body:day()} }), '04-day-declare', 860);
