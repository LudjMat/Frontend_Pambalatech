<template>
  <v-app>
    <AppMenu />
    <v-main>
      <v-container fluid class="pa-4 pa-sm-6">
    <h1 class="page-title">Mais vendidos</h1>
    <p class="page-description">
      Descobre os produtos mais procurados pelos nossos clientes.
    </p>

    <v-row class="mt-5">
      <v-col
        v-for="(product, index) in products"
        :key="product.name"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card rounded="lg" class="pa-2" elevation="2">
          <v-chip color="#c07d33" class="ma-2">
            Nº {{ index + 1 }}
          </v-chip>

          <ProductCard :product="product" />
        </v-card>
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
  { name: 'HP EliteBook', category: 'Computadores', price: '250.000 Kz', image: '/img/laptop.jpg' },
  { name: 'Samsung Galaxy', category: 'Telemóveis', price: '120.000 Kz', image: '/img/phone.jpg' },
  { name: 'Smartwatch', category: 'Acessórios', price: '45.000 Kz', image: '/img/watch.jpg' },
  { name: 'Auscultadores', category: 'Acessórios', price: '25.000 Kz', image: '/img/headphones.jpg' }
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