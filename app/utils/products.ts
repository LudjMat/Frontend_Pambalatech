export interface DemoProduct {
  id: number
  name: string
  image: string
  description: string
  price: string
  category: string
  sellerId: string
  sellerName: string
}

export const sellerProducts: DemoProduct[] = [
  {
    id: 1,
    name: 'Laptop HP EliteBook',
    image: '/img/laptop.jpg',
    description: 'Computador portátil em bom estado.',
    price: '250.000 Kz',
    category: 'Computadores',
    sellerId: 'vendedor-1',
    sellerName: 'Minha Loja'
  },
  {
    id: 2,
    name: 'Computador Desktop',
    image: '/img/laptop.jpg',
    description: 'Computador completo para trabalho.',
    price: '320.000 Kz',
    category: 'Computadores',
    sellerId: 'vendedor-1',
    sellerName: 'Minha Loja'
  },
  {
    id: 3,
    name: 'Smartphone Samsung',
    image: '/img/laptop.jpg',
    description: 'Telemóvel em excelente estado.',
    price: '120.000 Kz',
    category: 'Telemóveis',
    sellerId: 'vendedor-1',
    sellerName: 'Minha Loja'
  },
  {
    id: 4,
    name: 'Smartwatch',
    image: '/img/laptop.jpg',
    description: 'Relógio inteligente com várias funções.',
    price: '45.000 Kz',
    category: 'Smartwatches',
    sellerId: 'vendedor-1',
    sellerName: 'Minha Loja'
  },
  {
    id: 5,
    name: 'Portátil Lenovo',
    image: '/img/laptop.jpg',
    description: 'Portátil leve e rápido.',
    price: '280.000 Kz',
    category: 'Computadores',
    sellerId: 'vendedor-2',
    sellerName: 'Tech Angola'
  },
  {
    id: 6,
    name: 'iPhone 12',
    image: '/img/laptop.jpg',
    description: 'Telemóvel usado em bom estado.',
    price: '350.000 Kz',
    category: 'Telemóveis',
    sellerId: 'vendedor-2',
    sellerName: 'Tech Angola'
  },
  {
    id: 7,
    name: 'Auscultadores Bluetooth',
    image: '/img/laptop.jpg',
    description: 'Som de qualidade sem fios.',
    price: '25.000 Kz',
    category: 'Acessórios',
    sellerId: 'vendedor-2',
    sellerName: 'Tech Angola'
  },
  {
    id: 8,
    name: 'Consola de Jogos',
    image: '/img/laptop.jpg',
    description: 'Consola com comandos.',
    price: '180.000 Kz',
    category: 'Jogos',
    sellerId: 'vendedor-2',
    sellerName: 'Tech Angola'
  }
]

export function getHomeProducts(role?: string, userId?: string) {
  const published = sellerProducts.filter(product => Boolean(product.sellerId))

  if (role === 'vendedor') {
    return [...published].sort(
      (a, b) => Number(b.sellerId === userId) - Number(a.sellerId === userId)
    )
  }

  return published
}
