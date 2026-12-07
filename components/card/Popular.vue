<template>
  <v-col cols="12" sm="12" v-for="card in cardList" :key="card.id">
    <v-card flat class="category mb-2">
      <v-card-title class="subt text-center">Novidades</v-card-title>
      <v-btn class="rounded-pill btn2 ga-1">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
    </v-card>
    <v-row justify="center">
      <v-col v-for="popular in populars" :key="popular.id" cols="12" sm="6" md="3">
        <v-hover v-slot="{ isHovering, props }">
          <v-card v-bind="props" class="mx-auto" color="" max-width="400">
            <v-img :src="popular.image" :aspect-ratio="10 / 9" cover
            style="border: 1px solid black; border-radius: 5px;">
            </v-img>

            <v-card-title>
              {{ popular.name }}
            </v-card-title>
            <v-card-subtitle>
              {{ popular.description }}
            </v-card-subtitle>
            <v-card-text>
              {{popular.preço}}
            </v-card-text>
            <v-btn class="">Comprar</v-btn>
          </v-card>
        </v-hover>
      </v-col>
    </v-row>
  </v-col>
</template>

<script setup>
import { ref } from 'vue'

import MenuUser from '../../components/menu/MenuUser.vue'
import Footer from '../../components/footer.vue'
import { cardList } from '../../utils/cardTitle.ts'

const tab = ref('telemoveis')

const populars = ref([
  {
    id: 1,
    name: 'Laptop',
    image: '/img/laptop.jpg',
    description: 'Descrição',
    preço: 'Preço'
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