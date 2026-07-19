// Restaurant info + bilingual UI copy.
// Spanish (es) is the primary language; English (en) is the secondary toggle.
// Swap this file to reuse the template for another location.

export const restaurant = {
  name: 'Manso Hamburguesería',
  whatsappNumber: '34620521779',
  smsNumber: '+34620521779',
  phone: '+34 620 52 17 79',
  instagram: 'https://instagram.com/manso_laduquesa/',
  instagramHandle: '@manso_laduquesa',
  address: {
    line1: 'C. Cigala, Local 89',
    line2: '29692 Manilva, Málaga',
    line3: 'Costa del Sol',
    mapsQuery: 'C. Cigala, Local 89, 29692 Manilva, Málaga',
  },
  hours: [
    { es: 'Comida', en: 'Lunch', time: '13:00 – 15:30' },
    { es: 'Cena', en: 'Dinner', time: '19:00 – 23:00' },
  ],
};

export const defaultLang = 'es';

export const i18n = {
  es: {
    langToggleLabel: 'EN',
    nav: { menu: 'Carta', gallery: 'Galería', location: 'Cómo llegar' },
    hero: {
      kicker: 'Manilva, Costa del Sol',
      badge: 'Burger Gourmet',
      tagline:
        '170g de ternera tierna, pan artesano y sabores que no se contienen. Nombre manso. Sabor bravo.',
      ctaPrimary: 'Haz tu pedido',
      ctaSecondary: 'Ver la carta completa',
      hoursLine: 'Abierto todos los días · 13:00–15:30 y 19:00–23:00',
      bestSeller: 'la más pedida',
      videoCaption: 'Directo desde nuestra cocina',
    },
    why: {
      kicker: 'por qué manso',
      title: 'HECHO AL MOMENTO, NO PARA ESPERAR',
      f1t: '170g. Siempre.',
      f1d: 'Nada de relleno congelado — carne de ternera y buey fresca, formada a mano cada día.',
      f2t: 'Salsas de la casa',
      f2d: 'Desde la mayonesa de trufa hasta la BBQ lenta — aquí nada sale de un bote.',
      f3t: 'Pide en un toque',
      f3d: 'Monta tu pedido aquí, envíalo por WhatsApp y estará en la plancha antes de que llegues.',
    },
    menu: {
      kicker: 'lo que asamos',
      title: 'LA CARTA',
      hint: 'Toca',
      hint2: 'para añadir algo a tu pedido.',
      tabs: {
        all: 'Todo',
        starters: 'Entrantes',
        beef: 'Hamburguesas (Ternera)',
        ox: 'Hamburguesas (Buey)',
        sweets: 'Postres',
      },
      noteBeef: '170g de ternera tierna en pan artesano',
      noteOx: '170g de buey tierno en pan artesano',
      friesIncluded: 'Todas las hamburguesas incluyen patatas fritas caseras.',
      makeItDouble: 'Hazla doble',
      doubleCtaBeef: 'DOBLE TERNERA',
      doubleCtaOx: 'DOBLE BUEY',
      doubleBeef: '+5€ (ternera)',
      doubleOx: '+8€ (buey)',
    },
    gallery: {
      kicker: 'desde la parrilla',
      title: '@MANSO_LADUQUESA',
      blurb:
        'Un vistazo al comedor y a la parrilla. Síguenos para ver nuevas creaciones y dónde encontrarnos.',
      follow: 'Síguenos en Instagram',
      note: 'Fotos de muestra — sustitúyelas por vuestras stories reales antes de publicar.',
    },
    location: {
      kickerFind: 'ven a vernos',
      titleFind: 'CÓMO LLEGAR',
      directions: 'Cómo llegar',
      callUs: 'Llámanos',
      kickerHours: 'horario',
      titleHours: 'ABIERTO TODOS LOS DÍAS',
      hoursNote: 'Abierto todos los días, de lunes a domingo',
    },
    cart: {
      title: 'TU PEDIDO',
      empty: 'Tu pedido está vacío. Añade algo rico de la carta.',
      subtotal: 'Subtotal',
      orderType: 'Tipo de pedido',
      pickup: 'Recoger',
      delivery: 'A domicilio',
      name: 'Tu nombre',
      namePlaceholder: 'ej. Laura',
      address: 'Dirección de entrega',
      addressPlaceholder: 'Calle, número, piso, ciudad...',
      doubleTag: 'doble',
      send: 'Enviar pedido por WhatsApp',
      hint: 'Añade al menos un producto para enviar tu pedido.',
    },
    whatsapp: {
      greeting: '¡Hola! Quiero hacer un pedido en Manso Hamburguesería.',
      orderLabel: 'Pedido:',
      total: 'Total',
      name: 'Nombre',
      orderTypeLabel: 'Tipo de pedido',
      addressLabel: 'Dirección de entrega',
    },
  },

  en: {
    langToggleLabel: 'ES',
    nav: { menu: 'Menu', gallery: 'Gallery', location: 'Find Us' },
    hero: {
      kicker: 'Manilva, Costa del Sol',
      badge: 'Burger Gourmet',
      tagline:
        'Ox and beef from our own farm, layered on gourmet bread with toppings that never hold back.',
      ctaPrimary: 'Build your order',
      ctaSecondary: 'See the full menu',
      hoursLine: 'Open every day · 1:00 PM–3:30 PM & 7:00 PM–11:00 PM',
      bestSeller: 'best seller',
      videoCaption: 'Straight from our kitchen',
    },
    why: {
      kicker: 'why manso',
      title: 'MADE TO ORDER, NOT TO WAIT',
      f1t: '170g. Every time.',
      f1d: 'Never frozen filler — fresh beef and ox patties, hand-formed daily on-site.',
      f2t: 'Sauces made in-house',
      f2d: 'From smooth truffle mayo to slow BBQ — nothing comes out of a bottle here.',
      f3t: 'Order in one tap',
      f3d: "Build your order here, send it on WhatsApp, and it's on the grill before you arrive.",
    },
    menu: {
      kicker: 'what we grill',
      title: 'THE MENU',
      hint: 'Tap',
      hint2: 'to add something to your order.',
      tabs: {
        all: 'All',
        starters: 'Starters',
        beef: 'Hamburgers (Beef)',
        ox: 'Hamburgers (Ox)',
        sweets: 'Sweets',
      },
      noteBeef: '170g of tender beef on gourmet bread',
      noteOx: '170g of tender ox beef on gourmet bread',
      friesIncluded: 'All burgers include homemade fries.',
      makeItDouble: 'Make it double',
      doubleCtaBeef: 'DOUBLE BEEF',
      doubleCtaOx: 'DOUBLE OX',
      doubleBeef: '+5€ (beef)',
      doubleOx: '+8€ (ox)',
    },
    gallery: {
      kicker: 'from the grill',
      title: '@MANSO_LADUQUESA',
      blurb:
        'A few moments from the dining room and the pass. Follow along for new builds and where to find us next.',
      follow: 'Follow on Instagram',
      note: 'Placeholder photos shown here — swap in your real stories before this goes live.',
    },
    location: {
      kickerFind: 'come by',
      titleFind: 'FIND US',
      directions: 'Get directions',
      callUs: 'Call us',
      kickerHours: 'hours',
      titleHours: 'OPEN DAILY',
      hoursNote: 'Open every day, Monday to Sunday',
    },
    cart: {
      title: 'YOUR ORDER',
      empty: 'Your order is empty. Add something tasty from the menu.',
      subtotal: 'Subtotal',
      orderType: 'Order type',
      pickup: 'Pickup',
      delivery: 'Delivery',
      name: 'Your name',
      namePlaceholder: 'e.g. Laura',
      address: 'Delivery address',
      addressPlaceholder: 'Street, number, floor, city...',
      doubleTag: 'double',
      send: 'Send order to WhatsApp',
      hint: 'Add at least one item to send your order.',
    },
    whatsapp: {
      greeting: "Hello! I'd like to place an order at Manso Hamburguesería.",
      orderLabel: 'Order:',
      total: 'Total',
      name: 'Name',
      orderTypeLabel: 'Order type',
      addressLabel: 'Delivery address',
    },
  },
};

export function whatsappBaseLink(text) {
  return `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function smsBaseLink(text, isIOS = false) {
  const recipient = restaurant.smsNumber || restaurant.phone.replace(/[^\d+]/g, '');
  const separator = isIOS ? '&' : '?';
  return `sms:${recipient}${separator}body=${encodeURIComponent(text)}`;
}
