// Manso carta. Kainos iš ankstesnės versijos (menu.js). Burgerių vaizdai — Nano Banana 3 (Flow),
// sukurti pagal tikrą Manso burgerio nuotrauką iš @manso_laduquesa; pakeisti tikromis, kai restoranas atsiųs.

type L = { es: string; en: string };

export interface Burger {
  id: string;
  name: L;
  desc: L;
  beef: number;
  ox: number;
  img: string; // public/carta/<img>-{480,800}.webp
}

export interface Simple {
  id: string;
  name: L;
  price: number;
}

export const DOUBLE = { beef: 5, ox: 8 };

export const burgers: Burger[] = [
  {
    id: 'esencial',
    name: { es: 'La Esencial', en: 'The Essential' },
    desc: { es: 'Doble cheddar fundido, bacon ahumado.', en: 'Double melted cheddar, smoked bacon.' },
    beef: 14,
    ox: 17,
    img: 'esencial',
  },
  {
    id: 'francesa',
    name: { es: 'La Francesa', en: 'The French' },
    desc: { es: 'Queso roquefort azul, cebolla crujiente.', en: 'Blue roquefort cheese, crispy fried onion.' },
    beef: 15,
    ox: 18,
    img: 'francesa',
  },
  {
    id: 'montesa',
    name: { es: 'La Montesa', en: 'The Montesa' },
    desc: { es: 'Queso artesano, cebolla caramelizada.', en: 'Artisan cheese, caramelised onion.' },
    beef: 15,
    ox: 18,
    img: 'montesa',
  },
  {
    id: 'trufada',
    name: { es: 'La Trufada', en: 'The Truffle' },
    desc: { es: 'Cheddar ahumado, salsa de trufa negra.', en: 'Smoked cheddar, black truffle sauce.' },
    beef: 15,
    ox: 18,
    img: 'trufada',
  },
  {
    id: 'madurada',
    name: { es: 'La Madurada', en: 'The Aged' },
    desc: {
      es: 'Doble gouda curado, bacon, cebolla caramelizada, salsa BBQ.',
      en: 'Double aged gouda, bacon, caramelised onion, BBQ sauce.',
    },
    beef: 16,
    ox: 19,
    img: 'madurada',
  },
  {
    id: 'iberica',
    name: { es: 'La Ibérica', en: 'The Iberian' },
    desc: {
      es: 'Doble gouda curado, virutas de jamón ibérico de bellota.',
      en: 'Double aged gouda, acorn-fed Iberian ham shavings.',
    },
    beef: 16,
    ox: 19,
    img: 'iberica',
  },
  {
    id: 'crujiente',
    name: { es: 'La Crujiente', en: 'The Crispy' },
    desc: {
      es: 'Pollo crujiente, doble cheddar, bacon crujiente, mayonesa de trufa.',
      en: 'Crispy chicken, double cheddar, crispy bacon, truffle mayo.',
    },
    beef: 13,
    ox: 16,
    img: 'crujiente',
  },
];

export const starters: Simple[] = [
  { id: 'patatas', name: { es: 'Patatas fritas con 4 salsas', en: 'Fries with 4 sauces' }, price: 7 },
  { id: 'aros', name: { es: 'Aros de cebolla', en: 'Onion rings' }, price: 7 },
  { id: 'jalapenos', name: { es: 'Bocaditos de cheddar con jalapeños', en: 'Cheddar & jalapeño bites' }, price: 7 },
  { id: 'alitas', name: { es: 'Alitas de pollo', en: 'Chicken wings' }, price: 9 },
  { id: 'kentucky', name: { es: 'Pollo frito Kentucky con 2 salsas', en: 'Kentucky fried chicken, 2 sauces' }, price: 9 },
  { id: 'croq-jamon', name: { es: 'Croquetas de jamón', en: 'Ham croquettes' }, price: 9 },
  { id: 'croq-rabo', name: { es: 'Croquetas de rabo de toro', en: 'Oxtail croquettes' }, price: 9 },
  { id: 'croq-setas', name: { es: 'Croquetas de setas', en: 'Mushroom croquettes' }, price: 9 },
  { id: 'jamon', name: { es: 'Jamón ibérico', en: 'Iberian ham' }, price: 12 },
];

export const sweets: Simple[] = [
  { id: 'tarta-queso', name: { es: 'Tarta de queso', en: 'Cheesecake' }, price: 5.75 },
  { id: 'tres-choc', name: { es: 'Tarta tres chocolates', en: 'Three-chocolate cake' }, price: 5.75 },
  { id: 'tocino', name: { es: 'Tocino de cielo', en: 'Tocino de cielo' }, price: 5.75 },
];

export const euro = (n: number, lang: 'es' | 'en') =>
  lang === 'es'
    ? `${n.toFixed(2).replace('.00', '').replace('.', ',')} €`
    : `€${n.toFixed(2).replace('.00', '')}`;
