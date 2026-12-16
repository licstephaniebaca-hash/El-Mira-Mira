export const WHATSAPP = '529989374276';
export const PRICE = 35;
export const CUSTOM_EXTRA = 5;

export const MENU = [
  { id: 1, tag: 'Clásico', n: '01', name: 'Salsa Verde', desc: 'Pollo con salsa verde tradicional/artesanal.', det: '¡Ataques críticos de cubiertos!, Jugoso, verde y con el picor justo para subir de nivel.', image: 'img/verde.jpeg', bg: '#1f8a3b', hot: 4 },
  { id: 2, tag: 'Legendario', n: '02', name: 'Mole Poblano', desc: 'Receta artesanal dulce-picante con pollo.', det: 'El jefe final del sabor: oscuro, misterioso y con asento chilango.', image: 'img/mole.jpeg', bg: '#c1281c', hot: 1 },
  { id: 3, tag: 'Épico', n: '03', name: 'Rajas con Queso', desc: 'Chiles poblanos con queso que se derrite.', det: '¿Es un tamal enojado con corazón de queso?, ¡Que delicia!', image: 'img/rajas.jpeg', bg: '#ffd42a', hot: 3, dark: true },
  { id: 4, tag: 'Tierno', n: '04', name: 'Fresa para los finos', desc: 'El clásico esponjoso rosa tradicional.', det: 'Poción de felicidad: esponjoso, rosita, tierno y delicioso.', image: 'img/fresa.jpeg', bg: '#d4087a', hot: 0 },
  { id: 5, tag: 'Encantador', n: '05', name: 'Chocolate para waifus', desc: '100% chocolate tradicional.', det: 'dulce, calientito uffff... pura dulzura envuelta en hoja.', image: 'img/chocolate.jpeg', bg: '#2e280d', hot: 0 }
];
export const ZONES = [
   ['Vista Real', 0],
  ['la joya', 0],
  ['Galaxias', 5],
  ['Paseos del Mar', 5],
  ['Villas Lakin', 10],
  ['Cielo Nuevo', 10]
];

export const STEPS = [
  { key: 'masa', label: 'Masa', title: 'Paso 1: Elige tu masa', opts:
     [['Maíz Tradicional DF', '🌽'], ['Masa Chocolate', '🍫'], ['Masa Fresa', '🍓'], ['Masa Elote', '✨'], ['Masa Piña', '🍍'] , ['Maza Azul', '🟦'], ['Torteado', '🫔']] },
  { key: 'base', label: 'Base', title: 'Paso 2: Elige tu base', opts: 
    [['Salsa verde', '🥬'], ['Mole Poblano', '🌶️'], ['Salsa roja', '🌶️'], ['Salsa guajillo', '🌶️'], ['Salsa Morita', '🌶️'], ['Salsa Ciruela Pasa', '🌶️'], ['Salsa Tamarindo', '🌶️'], ['Salsa Piña', '🍍'], ['Mole Almendrado', '🌱'], ['Mole Verde', '🫒']] },
  { key: 'relleno', label: 'Relleno', title: 'Paso 3: Elige tu relleno', opts: 
    [['Pechuga Marinada', '🍗'],['Pechuga desmenuzada', '🍗'], ['Cerdo', '🥩'], ['Costilla', '🍖'], ['Queso Panela', '🧀'], ['Pasas', '🫐'], ['Frijol', '🫘'], ['Champiñones', '🍄‍🟫'], ['Guisado Vegetariano', '🍄‍🟫'], ['Gansito', '🍫']] },
  { key: 'nombre', label: 'Nombre', title: 'Paso 4: Ponle un nombre épico' }
];