export const WHATSAPP = '529989374276';
export const PRICE = 38;
export const CUSTOM_EXTRA = 5;

export const MENU = [
  { id: 1, tag: 'Clásico', n: '01', name: 'Salsa Verde', desc: 'Pollo con salsa verde tradicional/artesanal.', det: '¡Ataques críticos de cubiertos!, Jugoso, verde y con el picor justo para subir de nivel.', bg: '#1f8a3b', hot: 4 },
  { id: 2, tag: 'Legendario', n: '02', name: 'Mole Poblano', desc: 'Receta artesanal dulce-picante con pollo.', det: 'El jefe final del sabor: oscuro, misterioso y con asento chilango.', bg: '#c1281c', hot: 1 },
  { id: 3, tag: 'Épico', n: '03', name: 'Rajas con Queso', desc: 'Chiles poblanos con queso que se derrite.', det: '¿Es un tamal enojado con corazón de queso?, ¡Que delicia!', bg: '#ffd42a', hot: 3, dark: true },
  { id: 4, tag: 'Tierno', n: '04', name: 'Fresa para los finos', desc: 'El clásico esponjoso rosa tradicional.', det: 'Poción de felicidad: esponjoso, rosita, tierno y delicioso.', bg: '#d4087a', hot: 0 },
  { id: 5, tag: 'Encantador', n: '05', name: 'Chocolate para waifus', desc: '100% chocolate tradicional.', det: 'dulce, calientito uffff... pura dulzura envuelta en hoja.', bg: '#2e280d', hot: 0 }

];
export const ZONES = [
  ['Centro', 30],
  ['Supermanzanas', 40],
  ['Regiones', 50],
  ['Zona Hotelera', 70],
  ['Puerto Juárez', 60]
];

export const STEPS = [
  { key: 'masa', label: 'Masa', title: 'Paso 1: Elige tu masa', opts: [['Maíz tradicional', '🌽'], ['Masa dulce', '🍬'], ['Maíz azul', '🟦'], ['Masa especial', '✨']] },
  { key: 'base', label: 'Base', title: 'Paso 2: Elige tu base', opts: [['Salsa verde', '🥬'], ['Mole', '🍫'], ['Salsa roja', '🌶️'], ['Crema dulce', '🍮']] },
  { key: 'relleno', label: 'Relleno', title: 'Paso 3: Elige tu relleno', opts: [['Pollo', '🍗'], ['Cerdo', '🥩'], ['Rajas con queso', '🧀'], ['Frutas', '🍓'], ['Frijol', '🫘']] },
  { key: 'nombre', label: 'Nombre', title: 'Paso 4: Ponle un nombre épico' }
];