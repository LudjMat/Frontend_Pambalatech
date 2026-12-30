
<template>
  <v-app>
    <AppMenu />

    <v-main class="catalog-page">
      <v-container fluid class="catalog-container">

        <!-- Cabeçalho -->
        <div class="catalog-header mb-6">
          <div>
            <h1 class="page-title">Catálogo de produtos</h1>
            <p class="page-description">
              Explora os produtos electrónicos disponíveis na PambalaTech.
            </p>
          </div>

          <v-chip color="#c07d33" variant="tonal" prepend-icon="mdi-shopping">
            {{ filteredProducts.length }} produtos
          </v-chip>
        </div>

        <v-row>
          <!-- Filtros -->
          <v-col cols="12" md="3">
            <v-card class="filter-card pa-4" rounded="lg" elevation="0">
              <div class="d-flex justify-space-between align-center mb-4">
                <h3 class="section-title">Filtros</h3>
                <v-icon color="#c07d33">mdi-filter-variant</v-icon>
              </div>

              <v-text-field
                v-model="search"
                label="Pesquisar produto"
                prepend-inner-icon="mdi-magnify"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                clearable
                hide-details
                class="mb-4"
              />

              <v-select
                v-model="category"
                label="Categoria"
                :items="categories"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                clearable
                hide-details
                class="mb-4"
              />

              <v-select
                v-model="condition"
                label="Condição"
                :items="conditions"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                clearable
                hide-details
                class="mb-5"
              />

              <v-btn
                block
                color="#2c3e50"
                variant="outlined"
                rounded="lg"
                prepend-icon="mdi-filter-remove"
                @click="clearFilters"
              >
                Limpar filtros
              </v-btn>
            </v-card>
          </v-col>

          <!-- Produtos -->
          <v-col cols="12" md="9">
            <div class="products-header mb-5">
              <div>
                <h2 class="section-title">Produtos disponíveis</h2>
                <p class="text-caption text-medium-emphasis">
                  Encontra o equipamento ideal para ti.
                </p>
              </div>

              <v-select
                v-model="sort"
                :items="sortOptions"
                label="Ordenar por"
                variant="outlined"
                density="compact"
                rounded="lg"
                hide-details
                max-width="220"
              />
            </div>

            <v-row>
              <v-col
                v-for="product in filteredProducts"
                :key="product.id"
                cols="12"
                sm="6"
                lg="4"
                class="product-column"
              >
                <ProductCard :product="product" />
              </v-col>

              <!-- Estado vazio -->
              <v-col
                v-if="filteredProducts.length === 0"
                cols="12"
              >
                <v-card
                  class="empty-state pa-8 text-center"
                  rounded="lg"
                  elevation="0"
                >
                  <v-icon size="65" color="grey-lighten-1">
                    mdi-package-variant
                  </v-icon>

                  <h3 class="mt-4">Nenhum produto encontrado</h3>

                  <p class="text-medium-emphasis mt-2 mb-5">
                    Experimenta alterar os filtros ou a pesquisa.
                  </p>

                  <v-btn
                    color="#c07d33"
                    rounded="lg"
                    @click="clearFilters"
                  >
                    Ver todos os produtos
                  </v-btn>
                </v-card>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <Footer />
  </v-app>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

import AppMenu from '../../components/menu/AppMenu.vue'
import Footer from '../../components/footer.vue'
import ProductCard from '../../components/ProductCard.vue'
import { productCategoryNames } from '~/utils/categories'

const route = useRoute()
const search = ref('')

watch(
  () => route.query.search,
  value => {
    search.value = typeof value === 'string' ? value : ''
  },
  { immediate: true }
)
const category = ref(null)
const condition = ref(null)
const sort = ref('Nome')

watch(
  () => route.query.category,
  value => {
    category.value = typeof value === 'string' ? value : null
  },
  { immediate: true }
)

const categories = productCategoryNames

const conditions = [
  'Novo',
  'Usado',
  'Recondicionado'
]

const sortOptions = [
  'Nome',
  'Preço crescente',
  'Preço decrescente'
]

// Dados demonstrativos
const products = ref([
  {
    id: 1,
    name: 'HP EliteBook 820 G4',
    category: 'Computadores',
    condition: 'Usado',
    price: 250000,
    image: '/img/laptop.jpg'
  },
  {
    id: 2,
    name: 'Smartphone Samsung',
    category: 'Telemóveis',
    condition: 'Usado',
    price: 120000,
    image: '/img/phone.jpg'
  },
  {
    id: 3,
    name: 'Smartwatch',
    category: 'Smartwatches',
    condition: 'Novo',
    price: 45000,
    image: '/img/watch.jpg'
  },
  {
    id: 4,
    name: 'Auscultadores Bluetooth',
    category: 'Acessórios',
    condition: 'Novo',
    price: 25000,
    image: '/img/headphones.jpg'
  }
])

const filteredProducts = computed(() => {
  let result = products.value.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.value.toLowerCase().trim())

    const matchesCategory =
      !category.value || product.category === category.value

    const matchesCondition =
      !condition.value || product.condition === condition.value

    return matchesSearch && matchesCategory && matchesCondition
  })

  if (sort.value === 'Nome') {
    result = [...result].sort((a, b) =>
      a.name.localeCompare(b.name)
    )
  }

  if (sort.value === 'Preço crescente') {
    result = [...result].sort((a, b) => a.price - b.price)
  }

  if (sort.value === 'Preço decrescente') {
    result = [...result].sort((a, b) => b.price - a.price)
  }

  return result
})

function clearFilters() {
  search.value = ''
  category.value = null
  condition.value = null
  sort.value = 'Nome'
}
</script>

<style scoped>
.catalog-page {
  min-height: 100vh;
  background-color: #f3f4f6;
}

.catalog-container {
  padding: 35px;
}

.catalog-header,
.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.page-title {
  color: #2c3e50;
  font-size: 28px;
  font-weight: 700;
}

.page-description {
  color: #777;
  margin-top: 5px;
}

.section-title {
  color: #2c3e50;
  font-size: 19px;
  font-weight: 600;
}

.filter-card {
  background-color: white;
  border: 1px solid #e5e7eb;
}

@media (min-width: 960px) {
  .filter-card {
    position: sticky;
    top: 100px;
  }
}

.product-column {
  display: flex;
}

.product-column > * {
  width: 100%;
}

.empty-state {
  background-color: white;
  border: 1px solid #e5e7eb;
}

@media (max-width: 960px) {
  .catalog-container {
    padding: 24px;
  }
}

@media (max-width: 600px) {
  .catalog-container {
    padding: 16px 12px;
  }

  .catalog-header,
  .products-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .page-title {
    font-size: 24px;
  }

  .section-title {
    font-size: 18px;
  }

  .products-header :deep(.v-select) {
    width: 100%;
    max-width: 100%;
  }

  .filter-card {
    padding: 16px !important;
  }
}
</style>
