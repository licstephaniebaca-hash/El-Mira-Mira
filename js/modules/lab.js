import { STEPS, PRICE, CUSTOM_EXTRA, WHATSAPP } from '../data/config.js';
import { $ } from '../utils/dom.js';
import { addToCart } from './carrito.js';

let step = 0;
const craft = { masa: null, base: null, relleno: null, nombre: '' };

const craftDesc = () => `${craft.nombre} (${craft.masa} + ${craft.base} + ${craft.relleno})`;

export function renderLab() {
  $('#steps').innerHTML = STEPS.map((s, i) => `<button class="${i === step ? 'on' : craft[s.key] ? 'done' : ''}" data-s="${i}">${i + 1}<br>${s.label}</button>`).join('');
  const s = STEPS[step];
  $('#stepTitle').textContent = s.title;
  $('#opts').innerHTML = s.opts
    ? s.opts.map(([n, e]) => `<button class="opt ${craft[s.key] === n ? 'sel' : ''}" data-v="${n}"><span>${e}</span>${n}</button>`).join('')
    : `<div style="grid-column:1/-1"><input class="name-in" id="nameIn" maxlength="30" placeholder="Ej: El Jaguar del Caribe" value="${craft.nombre}"></div>`;

  $('#back').disabled = step === 0;
  $('#next').style.display = step === 3 ? 'none' : '';

  const emoji = k => {
    const st = STEPS.find(x => x.key === k);
    const o = st.opts.find(x => x[0] === craft[k]);
    return o ? o[1] : '';
  };

  $('#sMasa').textContent = emoji('masa');
  $('#sBase').textContent = emoji('base');
  $('#sRelleno').textContent = emoji('relleno');

  const parts = [craft.masa, craft.base, craft.relleno].filter(Boolean);
  $('#rName').textContent = craft.nombre || (parts.length ? '¿Cómo se llamará?' : '???');
  $('#rText').textContent = parts.length ? parts.join(' + ') : 'Elige ingredientes para empezar a craftear.';

  const ready = craft.masa && craft.base && craft.relleno && craft.nombre.trim();
  $('#addCustom').disabled = $('#challenge').disabled = !ready;
  $('#hint').style.display = ready ? 'none' : '';
}

export function initLab() {
  $('#steps').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { step = +b.dataset.s; renderLab(); }
  });

  $('#opts').addEventListener('click', e => {
    const b = e.target.closest('.opt');
    if (b) { craft[STEPS[step].key] = b.dataset.v; renderLab(); }
  });

  $('#opts').addEventListener('input', e => {
    if (e.target.id === 'nameIn') {
      craft.nombre = e.target.value;
      const keep = e.target.selectionStart;
      renderLab();
      const n = $('#nameIn');
      n.focus();
      n.setSelectionRange(keep, keep);
    }
  });

  $('#next').onclick = () => { step = Math.min(3, step + 1); renderLab(); };
  $('#back').onclick = () => { step = Math.max(0, step - 1); renderLab(); };
  $('#addCustom').onclick = () => addToCart('Personalizado: ' + craftDesc(), PRICE + CUSTOM_EXTRA, 1);
  $('#challenge').onclick = () => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('¡Reto para El Mira Mira! Quiero cotizar este tamal: ' + craftDesc())}`, '_blank');

  renderLab();
}