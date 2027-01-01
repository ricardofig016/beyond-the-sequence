// What the card fronts are made of, for the run bar: banded gold, grain and a notched double frame.
import { grain } from '../../ui/card/grain.ts';
import './material.css';

/** The card border's two notched lines, as a nine-slice tile. */
function notched(inset: number, radius: number) {
  const far = 96 - inset;
  const arc = `A${radius} ${radius} 0 0 0`;
  return `M${inset + radius} ${inset}H${far - radius}${arc} ${far} ${inset + radius}V${far - radius}${arc} ${far - radius} ${far}H${inset + radius}${arc} ${inset} ${far - radius}V${inset + radius}${arc} ${inset + radius} ${inset}Z`;
}
const line = (path: string) =>
  `<path d='${path}' fill='none' stroke='#0b0709' stroke-width='5'/><path d='${path}' fill='none' stroke='url(#g)' stroke-width='2.4'/>`;
const frame = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='96' y2='96'><stop offset='0' stop-color='#8d6a32'/><stop offset='.22' stop-color='#f6dc9a'/><stop offset='.5' stop-color='#a98240'/><stop offset='.76' stop-color='#eecf88'/><stop offset='1' stop-color='#7d5c2a'/></linearGradient><path d='${notched(2, 13)}' fill='#1b141a'/>${line(notched(2, 13))}${line(notched(8, 12))}</svg>`,
)}")`;

document.documentElement.style.setProperty('--frame', frame);
document.documentElement.style.setProperty('--grain', `url("${grain}")`);
