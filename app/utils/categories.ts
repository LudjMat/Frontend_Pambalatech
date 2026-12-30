export interface ProductCategory {
  title: string
  icon: string
}

export const productCategories: ProductCategory[] = [
  { title: 'Computadores', icon: 'mdi-laptop' },
  { title: 'Telemóveis', icon: 'mdi-cellphone' },
  { title: 'Smartwatches', icon: 'mdi-watch' },
  { title: 'Jogos', icon: 'mdi-gamepad-variant' },
  { title: 'Smart Home', icon: 'mdi-home-automation' },
  { title: 'Acessórios', icon: 'mdi-headphones' }
]

export const productCategoryNames = productCategories.map(category => category.title)
