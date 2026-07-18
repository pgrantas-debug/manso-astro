// Menu content, bilingual (es/en) per item. Swap this file to reuse the
// template for another location/menu. Images are direct Unsplash URLs —
// replace with your own product photography when ready.

export const IMG = {
  fries: 'https://images.unsplash.com/photo-1688978181542-87a886a16fbe?auto=format&fit=crop&w=300&q=70',
  wings: 'https://images.unsplash.com/photo-1566918214014-a3b3e0132267?auto=format&fit=crop&w=300&q=70',
  onionrings: 'https://images.unsplash.com/photo-1630825533949-74f62f54553a?auto=format&fit=crop&w=300&q=70',
  burger1: 'https://images.unsplash.com/photo-1667588011209-00ba38093eb0?auto=format&fit=crop&w=300&q=70',
  burger2: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=70',
  cheesecake: 'https://images.unsplash.com/photo-1543773495-2cd9248a5bda?auto=format&fit=crop&w=300&q=70',
  chococake: 'https://images.unsplash.com/photo-1516054575922-f0b8eeadec1a?auto=format&fit=crop&w=300&q=70',
};

export const MENU = {
  starters: {
    items: [
      { name: { es: 'Patatas fritas con 4 salsas', en: 'French Fries with 4 Sauces' }, price: 7, img: IMG.fries },
      { name: { es: 'Alitas de pollo', en: 'Chicken Wings' }, price: 9, img: IMG.wings },
      { name: { es: 'Croquetas de jamón', en: 'Ham Croquettes' }, price: 9 },
      { name: { es: 'Croquetas de rabo de toro', en: 'Oxtail Croquettes' }, price: 9 },
      { name: { es: 'Croquetas de setas', en: 'Mushroom Croquettes' }, price: 9 },
      { name: { es: 'Aros de cebolla', en: 'Onion Rings' }, price: 7, img: IMG.onionrings },
      { name: { es: 'Bocaditos de cheddar con jalapeños', en: 'Cheddar Bites with Jalapeños' }, price: 7, img: IMG.wings },
      { name: { es: 'Jamón ibérico', en: 'Iberian Ham' }, price: 12 },
      { name: { es: 'Pollo frito Kentucky con 2 salsas', en: 'Kentucky Fried Chicken with 2 Sauces' }, price: 9, img: IMG.wings },
    ],
  },
  beef: {
    noteKey: 'noteBeef',
    items: [
      { name: { es: 'La Esencial', en: 'The Essential' }, price: 14, desc: { es: 'Doble cheddar fundido, bacon ahumado.', en: 'Double melted cheddar, smoked bacon.' }, img: IMG.burger1 },
      { name: { es: 'La Francesa', en: 'The French Woman' }, price: 15, desc: { es: 'Queso roquefort azul, cebolla crujiente.', en: 'Blue roquefort cheese, crispy fried onion.' }, img: IMG.burger2 },
      { name: { es: 'La Montesa', en: 'The Montesa' }, price: 15, desc: { es: 'Queso artesano, cebolla caramelizada.', en: 'Artisanal cheese, caramelized onion.' }, img: IMG.burger1 },
      { name: { es: 'La Trufada', en: 'The Truffle' }, price: 15, desc: { es: 'Cheddar ahumado, salsa de trufa negra.', en: 'Smoked cheddar, black truffle sauce.' }, img: IMG.burger2 },
      { name: { es: 'La Madurada', en: 'The Mature One' }, price: 16, desc: { es: 'Doble gouda curado, bacon, cebolla caramelizada, salsa BBQ.', en: 'Double aged gouda, bacon, caramelized onion, BBQ sauce.' }, img: IMG.burger1 },
      { name: { es: 'La Ibérica', en: 'The Iberian' }, price: 16, desc: { es: 'Doble gouda curado, virutas de jamón ibérico de bellota.', en: 'Double aged gouda, acorn-fed Iberian ham shavings.' }, img: IMG.burger2 },
      { name: { es: 'La Crujiente', en: 'The Crispy' }, price: 13, desc: { es: 'Pollo crujiente y jugoso, doble cheddar fundido, bacon crujiente, suave mayonesa de trufa.', en: 'Crispy juicy chicken, double melted cheddar, crispy bacon, smooth truffle mayo.' }, img: IMG.burger1 },
    ],
  },
  ox: {
    noteKey: 'noteOx',
    items: [
      { name: { es: 'La Esencial Buey', en: 'The Essential Ox' }, price: 17, desc: { es: 'Doble cheddar fundido, bacon ahumado.', en: 'Double melted cheddar, smoked bacon.' }, img: IMG.burger2 },
      { name: { es: 'La Francesa Buey', en: 'The French Woman Ox' }, price: 18, desc: { es: 'Queso roquefort azul, cebolla crujiente.', en: 'Blue roquefort cheese, crispy fried onion.' }, img: IMG.burger1 },
      { name: { es: 'La Montesa Buey', en: 'The Montesa Ox' }, price: 18, desc: { es: 'Queso artesano, cebolla caramelizada.', en: 'Artisanal cheese, caramelized onion.' }, img: IMG.burger2 },
      { name: { es: 'La Trufada Buey', en: 'The Truffle Ox' }, price: 18, desc: { es: 'Cheddar ahumado, salsa de trufa negra.', en: 'Smoked cheddar, black truffle sauce.' }, img: IMG.burger1 },
      { name: { es: 'La Madurada Buey', en: 'The Mature One Ox' }, price: 19, desc: { es: 'Doble gouda curado, bacon, cebolla caramelizada, salsa BBQ.', en: 'Double aged gouda, bacon, caramelized onion, BBQ sauce.' }, img: IMG.burger2 },
      { name: { es: 'La Ibérica Buey', en: 'The Iberian Ox' }, price: 19, desc: { es: 'Doble gouda curado, virutas de jamón ibérico de bellota.', en: 'Double aged gouda, acorn-fed Iberian ham shavings.' }, img: IMG.burger1 },
      { name: { es: 'La Crujiente Buey', en: 'The Crispy Ox' }, price: 16, desc: { es: 'Pollo crujiente y jugoso, doble cheddar fundido, bacon crujiente, suave mayonesa de trufa.', en: 'Crispy juicy chicken, double melted cheddar, crispy bacon, smooth truffle mayo.' }, img: IMG.burger2 },
    ],
  },
  sweets: {
    items: [
      { name: { es: 'Tarta de queso', en: 'Cheesecake' }, price: 5.75, img: IMG.cheesecake },
      { name: { es: 'Tarta tres chocolates', en: 'Three Chocolate Cake' }, price: 5.75, img: IMG.chococake },
      { name: { es: 'Tocino de cielo', en: 'Tocino de Cielo' }, price: 5.75, img: IMG.cheesecake },
    ],
  },
};

// Instagram "stories" strip — replace image + caption with your real content.
export const STORIES = [
  { img: IMG.burger1, caption: { es: 'Nueva apertura', en: 'New opening' }, video: false },
  { img: IMG.burger2, caption: { es: 'La más pedida', en: 'Best seller' }, video: false },
  { img: IMG.wings, caption: { es: 'Detrás de cámaras', en: 'Behind the scenes' }, video: true },
  { img: IMG.onionrings, caption: { es: 'Recién hecho', en: 'Fresh off the grill' }, video: false },
  { img: IMG.cheesecake, caption: { es: 'Para terminar', en: 'To finish' }, video: false },
  { img: IMG.chococake, caption: { es: 'Conoce La Ibérica', en: 'Meet La Ibérica' }, video: true },
];
