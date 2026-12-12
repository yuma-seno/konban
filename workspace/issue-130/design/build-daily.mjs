import { board, render } from './kit.mjs';
import { home, calendar, day, declareSheet } from './scr-daily.mjs';
render(board({ index:'03 / 10', title:'今日 ・ 月間', sub:'起動して最初に開くのは「今日」。月は一瞥で、数字より余白で見せる。', left:{label:'④ 今日', sub:'kcal と残りは1枚に。3食は名前だけ。', body:home(), tab:'今日'}, right:{label:'⑤ 月間カレンダー', sub:'日付を長押しすると、買い物の範囲選択になる。', body:calendar(), tab:'献立'} }), '03-today-calendar', 860);
render(board({ index:'04 / 10', title:'1日詳細 ・ 申告', sub:'「食べなかった」を責めない。申告は1タップで、残り日程の調整を先に伝える。', left:{label:'⑥ 1日詳細', sub:'枠をタップすると選び直しと申告。', body:day()}, right:{label:'⑦ 申告シート', sub:'4つの選択と、量のスライダーだけ。', body:declareSheet()} }), '04-day-declare', 860);
