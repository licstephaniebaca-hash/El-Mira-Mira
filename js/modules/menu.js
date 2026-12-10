import { MENU, PRICE } from '../data/config.js';
import { $, money } from '../utils/dom.js';
import { addToCart } from './carrito.js';

const qty = {};

export function initMenu() {
  $('#cards').innerHTML = MENU.map(m => `
    <article class="card">
      <div class="top" style="background:${m.bg};${m.dark ? 'color:#1a0f2e' : ''}"><span>${m.tag}</span><span>N.º ${m.n}</span></div>
      <div class="pic" style="background:${m.bg}33"><img src="${m.image}" alt="${m.name}"></div>
      <div class="info">
        <h3>${m.name} <small>${'🔥'.repeat(m.hot)}</small></h3>
        <p class="desc">${m.desc}</p><p class="det">${m.det}</p>
        <div class="row"><span class="price">${money(PRICE)} MXN</span>
          <div class="qty"><button data-d="-1" data-id="${m.id}">−</button><span id="q${m.id}">1</span><button data-d="1" data-id="${m.id}">+</button></div></div>
        <button class="btn" data-add="${m.id}" style="background:${m.bg};${m.dark ? 'color:#1a0f2e' : ''}">🧺 Agregar al carrito</button>
      </div>
    </article>`).join('');

  MENU.forEach(m => (qty[m.id] = 1));

  $('#cards').addEventListener('click', e => {
    const t = e.target;
    if (t.dataset.d) {
      const id = t.dataset.id;
      qty[id] = Math.max(1, Math.min(99, qty[id] + +t.dataset.d));
      $('#q' + id).textContent = qty[id];
    }
    if (t.dataset.add) {
      const m = MENU.find(x => x.id == t.dataset.add);
      addToCart(m.name, PRICE, qty[m.id]);
      qty[m.id] = 1;
      $('#q' + m.id).textContent = 1;
    }
  });
}