import { render } from './kit.mjs';
import { shopping } from './scr-shopping.mjs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="760" viewBox="0 0 390 760">
<rect width="390" height="760" fill="#FBFAF4"/>
<g transform="translate(0 -280)">${shopping()}</g>
</svg>`;
render(svg, 'zoom-shop', 780);
