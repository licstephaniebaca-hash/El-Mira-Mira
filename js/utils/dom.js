export const $ = s => document.querySelector(s);
export const money = n => '$' + n;

let tt;
export function toast(t) {
  const el = $('#toast');
  el.textContent = t;
  el.classList.add('show');
  clearTimeout(tt);
  tt = setTimeout(() => el.classList.remove('show'), 1800);
}