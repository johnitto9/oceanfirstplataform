import { HIDDEN_PRODUCT_TAG } from 'lib/constants';
import { NextRequest, NextResponse } from 'next/server';
import {
  Cart,
  Collection,
  Menu,
  Page,
  Product
} from './types';

// --- MOCK DATA VERIFICADA (LINKS CHEQUEADOS) ---

const dummyProducts: Product[] = [
  {
    id: '1',
    handle: 'alfajores-chocolate-x24',
    availableForSale: true,
    title: 'Alfajores de Chocolate X 24',
    description: 'Caja de 24 alfajores de chocolate premium. Ideal para kioscos y autoservicios.',
    descriptionHtml: '<p>Caja de 24 alfajores de chocolate premium. Ideal para kioscos y autoservicios.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '18.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '18.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-alfajores.webp',
      altText: 'Alfajores de Chocolate',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-alfajores.webp', altText: 'Alfajores de Chocolate', width: 500, height: 500 }],
    seo: { title: 'Alfajores de Chocolate X 24', description: 'Alfajores premium' },
    tags: ['oferta', 'destacado'],
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    handle: 'chupetines-mega-bulto',
    availableForSale: true,
    title: 'MEGA Bulto de Chupetines',
    description: 'Bulto mayorista de chupetines surtidos. Alto margen de ganancia.',
    descriptionHtml: '<p>Bulto mayorista de chupetines surtidos. Alto margen de ganancia.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '18.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '18.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-chupetines.jpeg',
      altText: 'Chupetines Surtidos',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-chupetines.jpeg', altText: 'Chupetines Surtidos', width: 500, height: 500 }],
    seo: { title: 'MEGA Bulto de Chupetines', description: 'Chupetines mayorista' },
    tags: ['oferta', 'destacado'],
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    handle: 'gomitas-frutales-x50',
    availableForSale: true,
    title: 'Gomitas Frutales X 50 paq.',
    description: 'Pack de 50 unidades de gomitas frutales. Presentación exhibidora.',
    descriptionHtml: '<p>Pack de 50 unidades de gomitas frutales. Presentación exhibidora.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '18.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '18.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-gomitas.webp',
      altText: 'Gomitas Frutales',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-gomitas.webp', altText: 'Gomitas Frutales', width: 500, height: 500 }],
    seo: { title: 'Gomitas Frutales X 50', description: 'Gomitas surtidas' },
    tags: ['oferta', 'destacado'],
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    handle: 'snacks-salados-surtidos',
    availableForSale: true,
    title: 'Snacks Salados Surtidos',
    description: 'Mix de snacks salados para combos y promociones. Variedad completa.',
    descriptionHtml: '<p>Mix de snacks salados para combos y promociones. Variedad completa.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '18.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '18.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-surtidos.png',
      altText: 'Snacks Surtidos',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-surtidos.png', altText: 'Snacks Surtidos', width: 500, height: 500 }],
    seo: { title: 'Snacks Salados Surtidos', description: 'Snacks variados' },
    tags: ['oferta'],
    updatedAt: new Date().toISOString()
  },
  {
    id: '5',
    handle: 'caramelos-masticables-mix',
    availableForSale: true,
    title: 'Caramelos Masticables Mix',
    description: 'Variedad de caramelos masticables. Sabores surtidos para todos los gustos.',
    descriptionHtml: '<p>Variedad de caramelos masticables. Sabores surtidos para todos los gustos.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '16.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '16.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-5.png',
      altText: 'Caramelos Mix',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-5.png', altText: 'Caramelos Mix', width: 500, height: 500 }],
    seo: { title: 'Caramelos Masticables Mix', description: 'Caramelos surtidos' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '6',
    handle: 'chocolates-premium-x30',
    availableForSale: true,
    title: 'Chocolates Premium X 30',
    description: 'Caja de 30 chocolates premium. Calidad superior para clientes exigentes.',
    descriptionHtml: '<p>Caja de 30 chocolates premium. Calidad superior para clientes exigentes.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '22.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '22.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-6.png',
      altText: 'Chocolates Premium',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-6.png', altText: 'Chocolates Premium', width: 500, height: 500 }],
    seo: { title: 'Chocolates Premium X 30', description: 'Chocolates de calidad' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '7',
    handle: 'galletitas-dulces-variadas',
    availableForSale: true,
    title: 'Galletitas Dulces Variadas',
    description: 'Surtido de galletitas dulces. Perfecto para meriendas y desayunos.',
    descriptionHtml: '<p>Surtido de galletitas dulces. Perfecto para meriendas y desayunos.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '14.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '14.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-7.png',
      altText: 'Galletitas Dulces',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-7.png', altText: 'Galletitas Dulces', width: 500, height: 500 }],
    seo: { title: 'Galletitas Dulces Variadas', description: 'Galletitas surtidas' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '8',
    handle: 'chupetines-gigantes-x12',
    availableForSale: true,
    title: 'Chupetines Gigantes X 12',
    description: 'Pack de 12 chupetines gigantes. Ideal para exhibición en mostrador.',
    descriptionHtml: '<p>Pack de 12 chupetines gigantes. Ideal para exhibición en mostrador.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '19.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '19.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-8.png',
      altText: 'Chupetines Gigantes',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-8.png', altText: 'Chupetines Gigantes', width: 500, height: 500 }],
    seo: { title: 'Chupetines Gigantes X 12', description: 'Chupetines grandes' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '9',
    handle: 'gomitas-acidas-surtidas',
    availableForSale: true,
    title: 'Gomitas Ácidas Surtidas',
    description: 'Gomitas ácidas en variedad de sabores. Alto rendimiento y rotación.',
    descriptionHtml: '<p>Gomitas ácidas en variedad de sabores. Alto rendimiento y rotación.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '17.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '17.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-9.png',
      altText: 'Gomitas Ácidas',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-9.png', altText: 'Gomitas Ácidas', width: 500, height: 500 }],
    seo: { title: 'Gomitas Ácidas Surtidas', description: 'Gomitas ácidas' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '10',
    handle: 'snacks-picantes-mix',
    availableForSale: true,
    title: 'Snacks Picantes Mix',
    description: 'Mix de snacks picantes. Para el público que busca sabores intensos.',
    descriptionHtml: '<p>Mix de snacks picantes. Para el público que busca sabores intensos.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '15.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '15.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-10.png',
      altText: 'Snacks Picantes',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-10.png', altText: 'Snacks Picantes', width: 500, height: 500 }],
    seo: { title: 'Snacks Picantes Mix', description: 'Snacks picantes' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '11',
    handle: 'alfajores-triple-relleno',
    availableForSale: true,
    title: 'Alfajores Triple Relleno',
    description: 'Alfajores premium con triple relleno. Producto de alta gama.',
    descriptionHtml: '<p>Alfajores premium con triple relleno. Producto de alta gama.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '20.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '20.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-11.png',
      altText: 'Alfajores Triple',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-11.png', altText: 'Alfajores Triple', width: 500, height: 500 }],
    seo: { title: 'Alfajores Triple Relleno', description: 'Alfajores premium' },
    tags: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: '12',
    handle: 'caramelos-duros-frutales',
    availableForSale: true,
    title: 'Caramelos Duros Frutales',
    description: 'Caramelos duros con sabores frutales. Larga duración y buen margen.',
    descriptionHtml: '<p>Caramelos duros con sabores frutales. Larga duración y buen margen.</p>',
    options: [],
    priceRange: { maxVariantPrice: { amount: '13.50', currencyCode: 'ARS' }, minVariantPrice: { amount: '13.50', currencyCode: 'ARS' } },
    variants: [],
    featuredImage: {
      url: '/products/product-12.png',
      altText: 'Caramelos Duros',
      width: 500,
      height: 500
    },
    images: [{ url: '/products/product-12.png', altText: 'Caramelos Duros', width: 500, height: 500 }],
    seo: { title: 'Caramelos Duros Frutales', description: 'Caramelos frutales' },
    tags: [],
    updatedAt: new Date().toISOString()
  }
];

const dummyCollections: Collection[] = [
  {
    handle: 'all',
    title: 'Todos los productos',
    description: 'Catálogo completo Delify',
    seo: { title: 'Catálogo completo', description: 'Todos los productos mayoristas' },
    path: '/search',
    updatedAt: new Date().toISOString()
  },
  {
    handle: 'cyberweek',
    title: 'Cyberweek Neon Edition',
    description: 'Ediciones limitadas inspiradas en cultura pop, energéticas y sabores futuristas.',
    seo: { title: 'Cyberweek Delify', description: 'Bebidas neon y snacks futuristas' },
    path: '/search/cyberweek',
    updatedAt: new Date().toISOString()
  }
];

const collectionProductMap: Record<string, Product[]> = {
  all: dummyProducts,
  cyberweek: [
    'chupetines-mega-bulto',
    'chocolates-premium-x30',
    'galletitas-dulces-variadas',
    'chupetines-gigantes-x12',
    'gomitas-acidas-surtidas',
    'snacks-picantes-mix',
    'chupa-chups-pack',
    'caramelos-duros-frutales'
  ]
    .map((handle) => dummyProducts.find((p) => p.handle === handle))
    .filter(Boolean) as Product[]
};

// --- FUNCIONES MOCK ---

export async function shopifyFetch<T>(): Promise<{ status: number; body: T } | never> {
  return { status: 200, body: {} as T };
}

export async function getCart(): Promise<Cart | undefined> {
  return undefined; 
}

export async function createCart(): Promise<Cart> {
  return {
    id: 'mock-cart-id',
    checkoutUrl: '',
    cost: { subtotalAmount: { amount: '0', currencyCode: 'USD' }, totalAmount: { amount: '0', currencyCode: 'USD' }, totalTaxAmount: { amount: '0', currencyCode: 'USD' } },
    lines: [],
    totalQuantity: 0
  };
}

export async function addToCart(lines: { merchandiseId: string; quantity: number }[]): Promise<Cart> {
  return createCart();
}

export async function removeFromCart(lineIds: string[]): Promise<Cart> {
  return createCart();
}

export async function updateCart(lines: { id: string; merchandiseId: string; quantity: number }[]): Promise<Cart> {
  return createCart();
}

export async function getMenu(handle: string): Promise<Menu[]> {
  return [
    { title: 'Inicio', path: '/' },
    { title: 'Productos', path: '/search' },
    { title: 'Cyberweek', path: '/search/cyberweek' }
  ];
}

export async function getCollection(handle: string): Promise<Collection | undefined> {
  return dummyCollections.find((collection) => collection.handle === handle) ?? dummyCollections[0];
}

export async function getCollectionProducts({ collection, reverse, sortKey }: { collection: string; reverse?: boolean; sortKey?: string; }): Promise<Product[]> {
  const products = collectionProductMap[collection] ?? dummyProducts;
  return products;
}

export async function getCollections(): Promise<Collection[]> {
  return dummyCollections;
}

export async function getPage(handle: string): Promise<Page> {
  return {
    id: '1',
    title: 'Mock Page',
    handle: 'mock-page',
    body: '<h1>Página en construcción</h1><p>Migrando a Strapi...</p>',
    bodySummary: 'Página en construcción',
    seo: { title: 'Mock Page', description: 'Mock Page' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

export async function getPages(): Promise<Page[]> {
  return [];
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  return dummyProducts.find(p => p.handle === handle) || dummyProducts[0];
}

export async function getProductRecommendations(productId: string): Promise<Product[]> {
  return dummyProducts.slice(0, 4);
}

export async function getProducts({ query, reverse, sortKey }: { query?: string; reverse?: boolean; sortKey?: string; }): Promise<Product[]> {
  return dummyProducts;
}

export async function revalidate(req: NextRequest): Promise<NextResponse> {
  return NextResponse.json({ status: 200, revalidated: true, now: Date.now() });
}