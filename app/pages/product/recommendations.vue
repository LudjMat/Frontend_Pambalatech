<template>
  <v-app>
    <AppMenu />
    <v-main>
      <v-container fluid class="pa-4 pa-sm-6">
    <h1 class="page-title">Recomendações</h1>
    <p class="page-description">
      Produtos que podem despertar o teu interesse.
    </p>

    <v-alert
      type="info"
      variant="tonal"
      class="mt-5 mb-4"
    >
      As recomendações personalizadas serão apresentadas de acordo com
      as preferências e o histórico de navegação do utilizador.
    </v-alert>

    <v-row>
      <v-col
        v-for="product in products"
        :key="product.name"
        cols="12"
        sm="6"
        md="3"
      >
        <ProductCard :product="product" />
      </v-col>
    </v-row>
      </v-container>
    </v-main>
    <Footer />
  </v-app>
</template>

<script setup>
import AppMenu from '../../../components/menu/AppMenu.vue'
import Footer from '../../../components/footer.vue'
import ProductCard from '../../../components/ProductCard.vue'

const products = [
  { name: 'Portátil HP', category: 'Computadores', price: '250.000 Kz', image: '/img/laptop.jpg' },
  { name: 'Smartphone', category: 'Telemóveis', price: '120.000 Kz', image: '/img/phone.jpg' },
  { name: 'Relógio inteligente', category: 'Smartwatches', price: '45.000 Kz', image: '/img/watch.jpg' },
  { name: 'Headphones', category: 'Acessórios', price: '25.000 Kz', image: '/img/headphones.jpg' }
]
</script>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: clamp(24px, 5vw, 28px);
  font-weight: 700;
}
.page-description {
  color: #777;
}
</style>