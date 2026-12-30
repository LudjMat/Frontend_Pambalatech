
<template>
  <v-app class="landingPageVendedor">
    <AppMenu />
    <v-main>
      <v-container fluid>
        <v-row>
          <v-col cols="12">
            <v-row class="hero-row d-flex align-center justify-around">
              <v-col class="text-center hero-text" cols="12" sm="6">
                <h1 class="title1">Pambalatech</h1>
                <p class="par1">Aqui encontras as melhores opções de <br class="d-none d-sm-inline"> produtos electrônicos de <br class="d-none d-sm-inline">segunda mão.</p>
                <div class="d-flex flex-column flex-sm-row justify-center align-center ga-3 mt-6 mt-sm-8">
                  <v-btn class="text-none btn1 rounded-pill" size="x-large" variant="flat" @click="handleHeroBuy">
                    Comprar <v-icon icon="mdi mdi-arrow-right-circle" ></v-icon>
                  </v-btn>
                  <v-btn class="text-none btn1 rounded-pill" size="x-large" variant="flat" to="/dashboards/vendedor/Product?novo=1">
                    Novo produto <v-icon icon="mdi mdi-plus-circle" class="ml-1"></v-icon>
                  </v-btn>
                </div>
              </v-col>
              <v-col cols="12" sm="4" class="px-4 px-sm-2">
                <v-img src="/img/laptop.jpg"
                  alt="Computador portátil" cover class="img" height="300" width="100%"></v-img>
              </v-col>
            </v-row>
            <hr class="mt-4 mt-sm-2">
            <div class="categories-section">
              <div class="d-flex flex-wrap align-center justify-center ga-3 mb-2">
                <h2 class="subt">Categorias</h2>
                <v-btn class="rounded-pill btn2 ga-1" size="small">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
              </div>
              <v-card flat>
                <v-tabs v-model="tab" color="#c07d33" align-tabs="center" class="mt-4 category-tabs" show-arrows>
                  <v-btn class="text-none rounded-pill mr-2 btn3">Telemóveis</v-btn>
                  <v-btn class="text-none rounded-pill mr-2 btn3">Computadores</v-btn>
                  <v-btn class="text-none rounded-pill mr-2 btn3">Smartwatches</v-btn>
                  <v-btn class="text-none rounded-pill mr-2 btn3">Jogos</v-btn>
                  <v-btn class="text-none rounded-pill mr-2 btn3">Smart Home</v-btn>
                </v-tabs>
              </v-card>

              <Popular/>

              <div class="d-flex flex-wrap align-center justify-center ga-3 mt-6 mb-2">
                <h2 class="subt">Avaliações</h2>
                <v-btn class="rounded-pill btn2 ga-1" size="small">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
              </div>
              <Avaliacoes/>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
  <Footer/>
</template>

<script setup>
import { ref } from 'vue';

import AppMenu from '../../components/menu/AppMenu.vue';
import Footer from '../../components/footer.vue';
import {cardList} from '../../utils/cardTitle.ts';
import Avaliacoes from '../../components/card/avaliacoes.vue';
import Popular from '../../components/card/Popular.vue'

const route = useRoute();
const router = useRouter();
const { isAuthenticated } = useAuth();

function handleHeroBuy() {
  if (!isAuthenticated.value) {
    router.push({
      path: '/Login',
      query: { redirect: route.fullPath }
    });
    return;
  }

  router.push('/Catalogue');
}

const tab = ref('telemoveis')

const populars = ref([
  {
    id: 1,
    name: 'Laptop',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  },
  {
    id: 2,
    name: 'Computador',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  },
  {
    id: 3,
    name: 'Smartphone',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  },
  {
    id: 4,
    name: 'Smartphone',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  },
  {
    id: 5,
    name: 'Smartphone',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  },
  {
    id: 6,
    name: 'Smartphone',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  },
  {
    id: 7,
    name: 'Smartphone',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  }
  ,
  {
    id: 8,
    name: 'Smartphone',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    price: 'Preço'
  }
])
</script>
<style scoped>
.hero-row {
  min-height: 360px;
  padding: 24px 0;
}
.title1{
  font-size: clamp(34px, 8vw, 50px);
  font-weight: 700;
  line-height: 1.1;
  color: #c07d33;
  margin-top: 16px;
}
.par1{
  color:#000;
  font-size: clamp(14px, 3.5vw, 16px);
  padding: 0 8px;
}
.btn1{
  color:#c07d33;
  background-color:#f3f4f6;
  border: 1px solid black;
  min-height: 44px;
}
.img{
  width: 100%;
  height: 300px;
  z-index: 1;
  border-radius: 12px;
}
.subt{
  color: #c07d33;
  font-weight: bold;
  font-size: clamp(20px, 5vw, 24px);
  margin: 0;
}
.category{
  text-align: center;
  display: flex;
  justify-content: center;
}
.btn2{
  min-height: 32px;
  color: #c07d33;
}
.btn3{
  background-color: #2c3e50;
  color: #fff;
}
.categories-section {
  padding: 8px 0 32px;
}
.category-tabs :deep(.v-slide-group__content) {
  gap: 4px;
}
@media (max-width: 600px) {
  .hero-row {
    min-height: auto;
    padding: 16px 0 8px;
  }
}
.subt2{
  color: #c07d33;
}
/* .v-card.card1{
  transition: opacity 0.4s ease-in-out;
}
.v-card-card1:not(.on-hover){
  opacity: 0.6;
} */
.show-btns{
  color: #f3f4f6 !important;
}
.top{
  margin-top: 100%;
  margin-left: 20px;
}
.v-card--reveal{
  align-items: end;
  bottom: 0;
  justify-content: start;
  opacity: 0.9;
  position: absolute;
  width: 100%;
}
.ligne1{
  margin-top: 150px;
}
.ligne2{
  margin-top: 10px;
  padding: 0 250px 0 250px;
}
.imag{
  width: 100%;
  height: 300px;
  margin-top: 30px;
}
</style>