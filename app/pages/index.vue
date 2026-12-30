
<template>
  <v-app class="index">
    <AppMenu />
    <v-main>
      <v-container fluid class="index-container">
        <v-row>
          <v-col cols="12">
            <v-row class="hero-section d-flex align-center justify-around">
              <v-col class="text-center hero-text" cols="12" sm="6">
                <h1 class="title1">Pambalatech</h1>
                <p class="par1">
                  Aqui encontras as melhores opções de
                  <br class="d-none d-sm-inline">
                  produtos electrônicos de
                  <br class="d-none d-sm-inline">
                  segunda mão.
                </p>
                <v-btn class="text-none mt-6 mt-sm-8 btn1 rounded-pill" size="large" variant="flat" @click="handleHeroBuy">
                  Comprar <v-icon icon="mdi mdi-arrow-right-circle" class="ml-1"></v-icon>
                </v-btn>
              </v-col>
              <v-col cols="12" sm="5" md="4" class="hero-image-col">
                <v-img src="/img/laptop.jpg"
                  alt="Computador portátil" cover class="img"></v-img>
              </v-col>
            </v-row>
            <hr class="mt-2">
            <v-col class="px-0">
              <v-col cols="12" class="px-0">
                <v-card flat class="category mb-2">
                  <v-card-title class="subt text-center">Categorias</v-card-title>
                  <!-- <v-btn class="rounded-pill btn2 ga-1">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn> -->
                </v-card>
                <v-card flat class="d-flex align-center justify-center">
                  <v-tabs
                    v-model="tab"
                    color="#c07d33"
                    align-tabs="center"
                    class="mt-4 category-tabs"
                    show-arrows 
                  >
                    <v-tab
                      v-for="category in categories"
                      :key="category"
                      :value="category"
                      class="text-none rounded-pill mr-2 btn3 "
                    >
                      {{ category }}
                    </v-tab>
                  </v-tabs>
                </v-card>
              </v-col>
              <v-col cols="12" class="px-0" v-for="card in cardList" :key="card.id">
                <v-card flat class="category mb-2">
                  <v-card-title class="subt text-center">{{card.title}}</v-card-title>
                  <v-btn class="rounded-pill btn2 ga-1">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
                </v-card>
                <v-row justify="center">
                  <v-col v-for="popular in populars.slice(0, card.limit)" :key="popular.id"
                    cols="12" sm="6" md="4" lg="3" class="popular-col">
                    <v-hover v-slot="{ isHovering, props }">
                      <v-card
                        v-bind="props"
                        class="mx-auto popular-card"
                        color=""
                        max-width="400"
                      >
                        <v-img
                          :src="popular.image"
                          :aspect-ratio="10 / 9"
                          cover
                          style="border: 1px solid black; border-radius: 5px;"
                        >
                        </v-img>

                        <v-card-title>
                          {{ popular.name }}
                        </v-card-title>
                        <v-card-subtitle>
                          {{ popular.description }}
                        </v-card-subtitle>
                        <v-card-text>
                          {{popular.price}}
                        </v-card-text>
                        <v-card class="d-flex justify-center align-center">
                          <v-btn
                            class="mb-4 rounded-pill text-black"
                            style="border: 1px solid black;"
                            color="#059669"
                            @click="handleBuy"
                          >
                            Comprar
                          </v-btn>
                        </v-card>
                      </v-card>
                    </v-hover>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="12" class="px-0">
                <v-card flat class="category mb-2">
                  <v-card-title class="subt text-center">Avaliações</v-card-title>
                  <v-btn class="rounded-pill btn2 ga-1">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
                </v-card>
                <Avaliacoes/>
                
              </v-col>
            </v-col>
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

const route = useRoute();
const router = useRouter();
const { isAuthenticated } = useAuth();

function redirectToLogin() {
  router.push({
    path: '/Login',
    query: { redirect: route.fullPath }
  });
}

function handleBuy() {
  if (!isAuthenticated.value) {
    redirectToLogin();
  }
}

function handleHeroBuy() {
  if (!isAuthenticated.value) {
    redirectToLogin();
    return;
  }

  router.push('/Catalogue');
}

const tab = ref('Telemóveis')

const categories = [
  'Telemóveis',
  'Computadores',
  'Smartwatches',
  'Jogos',
  'Smart Home'
]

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
.index-container {
  padding-inline: 24px;
}

.hero-section {
  min-height: 400px;
  padding: 16px 0 32px;
  gap: 24px;
}

.title1 {
  font-size: clamp(36px, 6vw, 50px);
  font-weight: 700;
  line-height: 1.1;
  color: #c07d33;
  margin-top: 40px;
}

.par1 {
  color: #000;
  margin-top: 16px;
  line-height: 1.6;
}

.btn1 {
  color: #c07d33;
  background-color: #f3f4f6;
  border: 1px solid #000;
  min-height: 48px;
  height: auto;
  padding-inline: 28px;
}

.img {
  width: 100%;
  height: 300px;
  border-radius: 16px;
  z-index: 1;
}

.subt {
  color: #c07d33;
  font-weight: 700;
  font-size: 24px;
  margin: 0;
  padding: 8px 16px;
  white-space: normal;
}

.category {
  text-align: center;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.btn2 {
  min-height: 34px;
  height: auto;
  color: #c07d33;
}

.btn3 {
  background-color: #2c3e50 !important;
  color: #fff !important;
}

.category-tabs {
  max-width: 100%;
}

.category-tabs :deep(.v-slide-group__content) {
  gap: 4px;
}

.popular-col {
  display: flex;
}

.popular-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

@media (max-width: 960px) {
  .hero-section {
    min-height: auto;
  }

  .title1 {
    margin-top: 20px;
  }
}

@media (max-width: 600px) {
  .index-container {
    padding-inline: 12px;
  }

  .hero-section {
    padding: 8px 0 24px;
    gap: 8px;
  }

  .hero-image-col {
    padding-top: 0;
  }

  .img {
    height: 220px;
  }

  .subt {
    font-size: 21px;
  }

  .category {
    gap: 6px;
  }
}
</style>