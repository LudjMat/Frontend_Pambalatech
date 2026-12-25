<template>
  <v-container fluid class="pa-6">
    <h1 class="page-title">Catálogo de produtos</h1>
    <p class="page-description">
      Explora os produtos electrónicos disponíveis na PambalaTech.
    </p>

    <v-row class="mt-5">
      <v-col cols="12" md="3">
        <v-card rounded="lg" class="pa-4">
          <h3 class="mb-4">Filtros</h3>

          <v-text-field
            v-model="search"
            label="Pesquisar produto"
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            density="compact"
          />

          <v-select
            v-model="category"
            label="Categoria"
            :items="categories"
            variant="outlined"
            density="compact"
          />

          <v-select
            v-model="condition"
            label="Condição"
            :items="['Novo', 'Usado', 'Recondicionado']"
            clearable
            variant="outlined"
            density="compact"
          />

          <v-btn block color="#c07d33" @click="clearFilters">
            Limpar filtros
          </v-btn>
        </v-card>
      </v-col>

      <v-col cols="12" md="9">
        <div class="d-flex justify-space-between align-center mb-4">
          <h3>Produtos disponíveis</h3>

          <v-select
            v-model="sort"
            :items="['Nome', 'Preço crescente', 'Preço decrescente']"
            label="Ordenar por"
            density="compact"
            variant="outlined"
            hide-details
            max-width="210"
          />
        </div>

        <v-row>
          <v-col
            v-for="product in filteredProducts"
            :key="product.name"
            cols="12"
            sm="6"
            lg="4"
          >
            <ProductCard :product="product" />
          </v-col>

          <v-col v-if="!filteredProducts.length" cols="12">
            <v-alert type="info">
              Nenhum produto encontrado.
            </v-alert>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../../components/ProductCard.vue'

const search = ref('')
const category = ref(null)
const condition = ref(null)
const sort = ref('Nome')

const categories = [
  'Computadores',
  'Telemóveis',
  'Smartwatches',
  'Jogos',
  'Acessórios'
]

const products = [
  { name: 'HP EliteBook 820 G4', category: 'Computadores', condition: 'Usado', price: '250.000 Kz', image: '/img/laptop.jpg' },
  { name: 'Smartphone Samsung', category: 'Telemóveis', condition: 'Usado', price: '120.000 Kz', image: '/img/phone.jpg' },
  { name: 'Smartwatch', category: 'Smartwatches', condition: 'Novo', price: '45.000 Kz', image: '/img/watch.jpg' },
  { name: 'Auscultadores Bluetooth', category: 'Acessórios', condition: 'Novo', price: '25.000 Kz', image: '/img/headphones.jpg' }
]

const filteredProducts = computed(() => {
  let result = products.filter(product =>
    product.name.toLowerCase().includes(search.value.toLowerCase()) &&
    (!category.value || product.category === category.value) &&
    (!condition.value || product.condition === condition.value)
  )

  if (sort.value === 'Nome') {
    result = [...result].sort((a, b) => a.name.localeCompare(b.name))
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
.page-title {
  color: #2c3e50;
  font-size: 28px;
  font-weight: 700;
}
.page-description {
  color: #777;
}
</style>