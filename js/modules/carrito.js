import { ZONES, WHATSAPP } from '../data/config.js';
import { $, money, toast } from '../utils/dom.js';

const cart = [];

export function addToCart(name, price, q) {
  const f = cart.find(i => i.name === name);
  f ? (f.q += q) : cart.push({ name, price, q });
  renderCart();
  toast(`✅ ${name} agregado`);
}

export function renderCart() {
  $('#cartCount').textContent = cart.reduce((a, i) => a + i.q, 0);
  $('#cartList').innerHTML = cart.length
    ? cart.map((i, k) => `<li><span>${i.q} × ${i.name}</span><span>${money(i.price * i.q)} <button data-rm="${k}" aria-label="Quitar">✕</button></span></li>`).join('')
    : '<li class="empty">Tu carrito está vacío. ¡Agrega unos tamales!</li>';

  const sub = cart.reduce((a, i) => a + i.price * i.q, 0);
  const ship = cart.length ? ZONES[$('#zoneSel').value][1] : 0;

  $('#sub').textContent = money(sub);
  $('#ship').textContent = money(ship);
  $('#total').textContent = money(sub + ship) + ' MXN';
}

export function initCart() {
  $('#cartList').addEventListener('click', e => {
    if (e.target.dataset.rm) {
      cart.splice(+e.target.dataset.rm, 1);
      renderCart();
    }
  });

  $('#zoneSel').onchange = renderCart;

  const drawer = $('#drawer');
  $('#openCart').onclick = () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); };
  $('#closeCart').onclick = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); };

  $('#sendWA').onclick = () => {
    if (!cart.length) return toast('Agrega al menos un tamal');
    const [zona, envio] = ZONES[$('#zoneSel').value];
    const sub = cart.reduce((a, i) => a + i.price * i.q, 0);
    const lines = cart.map(i => `• ${i.q} × ${i.name} — ${money(i.price * i.q)}`).join('\n');
    const msg = `¡Hola El Mira Mira! Quiero hacer un pedido:\n${lines}\n\nZona: ${zona} (envío ${money(envio)})\nTotal: ${money(sub + envio)} MXN\nNombre: ${$('#custName').value || '—'}\nDirección: ${$('#custAddr').value || '—'}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  renderCart();
}