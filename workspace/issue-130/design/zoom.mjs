import { phone, render } from './kit.mjs';
import { passkeySheet } from './scr-start.mjs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844" viewBox="0 0 390 844">${phone({x:0,y:0,label:'',sub:'',body:passkeySheet(),id:'z'})}</svg>`;
render(svg, 'zoom-passkey', 780);
