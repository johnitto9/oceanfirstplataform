export type ProductSummary = {
  id: string;
  title: string;
  price: string;
  img: string;
  badge?: 'OFERTA';
};

export const products: ProductSummary[] = [
  { id: 'oreo-durazno', title: 'Galletitas Oreo Durazno 16u', price: '$18.50', img: '/products/product-alfajores.webp', badge: 'OFERTA' },
  { id: 'takis-blue-heat', title: 'Takis Blue Heat Box x10', price: '$18.50', img: '/products/product-chupetines.jpeg', badge: 'OFERTA' },
  { id: 'chocolate-feastables', title: 'Chocolate Feastables Peanut Butter', price: '$22.50', img: '/products/product-gomitas.webp', badge: 'OFERTA' },
  { id: 'lays-scallops', title: "Lay's Scallops Importadas", price: '$18.50', img: '/products/product-surtidos.png', badge: 'OFERTA' },
  { id: 'lays-langosta', title: "Lay's Langosta Creamy Gourmet", price: '$16.50', img: '/products/product-5.png' },
  { id: 'strike-goku', title: 'Strike One DBZ Goku Energy', price: '$21.50', img: '/products/product-6.png' },
  { id: 'fanta-grape', title: 'Fanta Grape Importada 355ml', price: '$14.50', img: '/products/product-7.png' },
  { id: 'strike-freezer', title: 'Strike One DBZ Freezer Energy', price: '$21.50', img: '/products/product-8.png' },
  { id: 'dr-pepper', title: 'Dr Pepper Cream Soda', price: '$17.50', img: '/products/product-9.png' },
  { id: 'strike-cell', title: 'Strike One DBZ Cell Energy', price: '$21.50', img: '/products/product-10.png' },
  { id: 'chupa-chups-pack', title: 'Chupa Chups Sparkling Pack', price: '$20.50', img: '/products/product-11.png' },
  { id: 'pepsi-cherry', title: 'Pepsi Wild Cherry Lata', price: '$13.50', img: '/products/product-12.png' }
];
