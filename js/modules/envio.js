import { ZONES } from '../data/config.js';
import { $, money } from '../utils/dom.js';

export function initShipping() {
  $('#zones').innerHTML = ZONES.map(([z, p]) => `<li>${z}<b>${money(p)} MXN</b></li>`).join('');
  $('#zoneSel').innerHTML = ZONES.map(([z, p], i) => `<option value="${i}">${z} (${money(p)})</option>`).join('');
}