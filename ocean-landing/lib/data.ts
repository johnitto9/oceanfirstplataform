// Datos de la landing de Ocean. Todo lo marcado "VALIDAR" es placeholder a confirmar con Ocean.
// Fotos: catálogo oficial de Felfort (felfort.com.ar) y fotos de fabricante publicadas en
// supermercados (Carrefour/Día/Jumbo). Logos: Wikimedia Commons.

export const OCEAN = {
  name: 'Ocean',
  legal: 'Distribuidora de Golosinas Ocean',
  founded: 1966,
  address: 'Brandsen 242',
  city: 'Bahía Blanca, Buenos Aires',
  // VALIDAR: número de WhatsApp en formato internacional sin "+" (ej. 5492914000000).
  // Vacío = WhatsApp abre el selector de contacto con el mensaje armado.
  whatsapp: '',
  // VALIDAR: horarios reales.
  hours: [
    { d: 'Lunes a viernes', h: '8:00 – 12:30 · 16:00 – 20:00' },
    { d: 'Sábados', h: '8:30 – 13:00' }
  ],
  facebook: 'https://www.facebook.com/oceangolosinas',
  // VALIDAR: datos para las páginas legales (Meta los revisa al aprobar la app / WhatsApp Business).
  email: 'contacto@oceangolosinas.com.ar', // VALIDAR: casilla real que alguien lea
  cuit: '', // VALIDAR: CUIT de la razón social (vacío = no se muestra)
  site: 'https://oceangolosinas.com.ar',
  legalUpdated: '6 de diciembre de 2026',
  maps: 'https://www.google.com/maps/search/?api=1&query=Brandsen+242+Bah%C3%ADa+Blanca'
};

export type CategoryId =
  | 'chocolates'
  | 'alfajores'
  | 'caramelos'
  | 'chicles'
  | 'galletitas'
  | 'snacks'
  | 'bebidas'
  | 'temporada';

export const CATEGORIES: { id: CategoryId; name: string; blurb: string; cover: string[] }[] = [
  { id: 'chocolates', name: 'Chocolates', blurb: 'Felfort, bocaditos, tabletas y bombones', cover: ['marroc', 'dos-corazones', 'jack'] },
  { id: 'alfajores', name: 'Alfajores', blurb: 'Simples, triples y de autor', cover: ['fantoche', 'cachafaz'] },
  { id: 'caramelos', name: 'Caramelos y gomitas', blurb: 'Masticables, rollos y chupetines', cover: ['sugus', 'pico-dulce'] },
  { id: 'chicles', name: 'Chicles', blurb: 'Para el mostrador', cover: ['beldent', 'bubbaloo'] },
  { id: 'galletitas', name: 'Galletitas', blurb: 'Dulces y para el mate', cover: ['oreo', 'tia-maruca'] },
  { id: 'snacks', name: 'Snacks', blurb: 'Papas, nachos y chizitos', cover: ['lays', 'doritos'] },
  { id: 'bebidas', name: 'Bebidas', blurb: 'Gaseosas y energizantes', cover: ['coca', 'sprite'] },
  { id: 'temporada', name: 'Fiestas', blurb: 'Turrones, garrapiñada y surtidos', cover: ['surtido-fiestas', 'turron-mani'] }
];

export type Product = {
  id: string; // = nombre del archivo en /public/products/<id>.webp
  name: string;
  brand: string;
  category: CategoryId;
  // VALIDAR: presentación/bulto real con la lista de Ocean.
  pack: string;
  tag?: 'Más vendido' | 'Clásico' | 'Fiestas' | 'Nuevo';
};

export const img = (id: string) => `/products/${id}.webp`;

export const FELFORT: Product[] = [
  { id: 'marroc', name: 'Marroc', brand: 'Felfort', category: 'chocolates', pack: 'Bocadito · display', tag: 'Más vendido' },
  { id: 'dos-corazones', name: 'Dos Corazones', brand: 'Felfort', category: 'chocolates', pack: 'Display', tag: 'Más vendido' },
  { id: 'jack', name: 'Jack', brand: 'Felfort', category: 'chocolates', pack: 'Chocolate con sorpresa · display', tag: 'Clásico' },
  { id: 'marroc-cric', name: 'Marroc Cric', brand: 'Felfort', category: 'chocolates', pack: 'Bocadito crocante · display' },
  { id: 'paraguitas', name: 'Paragüitas', brand: 'Felfort', category: 'chocolates', pack: 'Display', tag: 'Clásico' },
  { id: 'tivis', name: 'Tivis', brand: 'Felfort', category: 'chocolates', pack: 'Display' },
  { id: 'licoritas', name: 'Licoritas', brand: 'Felfort', category: 'chocolates', pack: 'Botellitas con licor · display' },
  { id: 'cericet', name: 'Cericet', brand: 'Felfort', category: 'chocolates', pack: 'Bombón con cereza · display' },
  { id: 'mentitas', name: 'Mentitas', brand: 'Felfort', category: 'chocolates', pack: 'Display' },
  { id: 'huevo-jack', name: 'Huevo Jack', brand: 'Felfort', category: 'chocolates', pack: 'Con sorpresa · display' },
  { id: 'bananina', name: 'Bananina', brand: 'Felfort', category: 'chocolates', pack: 'Caja' },
  { id: 'tableton', name: 'Tabletón Leche y Maní', brand: 'Felfort', category: 'chocolates', pack: 'Tableta 75 g' }
];

export const PRODUCTS: Product[] = [
  ...FELFORT,
  { id: 'block', name: 'Cofler Block', brand: 'Arcor', category: 'chocolates', pack: 'Tableta 38 g' },
  { id: 'milka', name: 'Milka Chocopause', brand: 'Milka', category: 'chocolates', pack: 'Leche 45 g' },
  { id: 'fantoche', name: 'Fantoche Triple', brand: 'Fantoche', category: 'alfajores', pack: 'Chocolate 85 g', tag: 'Más vendido' },
  { id: 'jorgito', name: 'Jorgito', brand: 'Jorgito', category: 'alfajores', pack: 'Chocolate · pack x6' },
  { id: 'guaymallen', name: 'Guaymallén', brand: 'Guaymallén', category: 'alfajores', pack: 'Dulce de leche 38 g', tag: 'Clásico' },
  { id: 'cachafaz', name: 'Cachafaz', brand: 'Cachafaz', category: 'alfajores', pack: 'Chocolate negro 60 g' },
  { id: 'bonobon', name: 'Alfajor Bon o Bon', brand: 'Arcor', category: 'alfajores', pack: '40 g' },
  { id: 'havanna', name: 'Havanna', brand: 'Havanna', category: 'alfajores', pack: 'Mixtos · caja x6' },
  { id: 'sugus', name: 'Sugus', brand: 'Arcor', category: 'caramelos', pack: 'Masticables 150 g' },
  { id: 'mogul', name: 'Mogul rollo', brand: 'Arcor', category: 'caramelos', pack: 'Frutal 35 g', tag: 'Más vendido' },
  { id: 'pico-dulce', name: 'Pico Dulce', brand: 'Pico Dulce', category: 'caramelos', pack: 'Chupetín · display' },
  { id: 'beldent', name: 'Beldent', brand: 'Mondelez', category: 'chicles', pack: 'Menta · x6' },
  { id: 'topline', name: 'Topline 7', brand: 'Arcor', category: 'chicles', pack: 'Atomic Strong 14 g' },
  { id: 'bubbaloo', name: 'Bubbaloo', brand: 'Mondelez', category: 'chicles', pack: 'Tutti frutti 5 g' },
  { id: 'oreo', name: 'Oreo', brand: 'Mondelez', category: 'galletitas', pack: 'Chocolate 118 g' },
  { id: 'terrabusi', name: 'Terrabusi Chips', brand: 'Terrabusi', category: 'galletitas', pack: '144 g' },
  { id: 'tia-maruca', name: 'Mantequitas', brand: 'Tía Maruca', category: 'galletitas', pack: '200 g' },
  { id: 'lays', name: "Lay's Clásicas", brand: "Lay's", category: 'snacks', pack: '85 g', tag: 'Más vendido' },
  { id: 'pehuamar', name: 'Pehuamar Clásicas', brand: 'Pehuamar', category: 'snacks', pack: '135 g' },
  { id: 'doritos', name: 'Doritos Queso', brand: 'Doritos', category: 'snacks', pack: '77 g' },
  { id: 'cheetos', name: 'Cheetos Queso Crema', brand: 'Cheetos', category: 'snacks', pack: '85 g' },
  { id: 'coca', name: 'Coca-Cola', brand: 'Coca-Cola', category: 'bebidas', pack: '1 L', tag: 'Más vendido' },
  { id: 'sprite', name: 'Sprite', brand: 'Coca-Cola', category: 'bebidas', pack: '600 ml' },
  { id: 'manaos', name: 'Manaos Cola', brand: 'Manaos', category: 'bebidas', pack: '2,25 L' },
  { id: 'speed', name: 'Speed Unlimited', brand: 'Speed', category: 'bebidas', pack: 'Lata 250 ml' },
  { id: 'surtido-fiestas', name: 'Surtido Felices Fiestas', brand: 'Felfort', category: 'temporada', pack: 'Caja surtida', tag: 'Fiestas' },
  { id: 'espumon-marroc', name: 'Turrón Espumón de Marroc', brand: 'Felfort', category: 'temporada', pack: 'Barra', tag: 'Fiestas' },
  { id: 'turron-mani', name: 'Turrón de Maní con DDL', brand: 'Felfort', category: 'temporada', pack: 'Barra', tag: 'Fiestas' },
  { id: 'garrapinada', name: 'Garrapiñada de Maní', brand: 'Felfort', category: 'temporada', pack: 'Bolsa', tag: 'Fiestas' },
  { id: 'turron-arcor', name: 'Turrón de Maní', brand: 'Arcor', category: 'temporada', pack: '80 g' }
];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

// Logos en /public/brands/<file>.webp
export const BRAND_LOGOS: { name: string; file: string }[] = [
  { name: 'Felfort', file: 'felfort' },
  { name: 'Arcor', file: 'arcor' },
  { name: 'Coca-Cola', file: 'coca-cola' },
  { name: 'Havanna', file: 'havanna' },
  { name: "Lay's", file: 'lays' },
  { name: 'Terrabusi', file: 'terrabusi' },
  { name: 'Oreo', file: 'oreo' },
  { name: 'Bagley', file: 'bagley' },
  { name: 'Milka', file: 'milka' },
  { name: 'Cheetos', file: 'cheetos' },
  { name: 'Georgalos', file: 'georgalos' },
  { name: 'Pepsi', file: 'pepsi' }
];
