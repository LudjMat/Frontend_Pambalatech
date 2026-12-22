
<template>
  <v-app class="index">
    <Menu/>
    <v-main>
      <v-container fluid>
        <v-row>
          <v-col cols="12">
            <v-row style="height: 400px;" class="d-flex items-center justify-around">
              <v-col class="text-center" cols="12" sm="6">
                <h1 class="title1">Pambalatech</h1>
                <p class="par1">Aqui encontras as melhores opções de <br> produtos electrônicos de <br>segunda mão.</p>
                <v-btn class="text-none mt-8 btn1 rounded-pill" size="x-large" variant="flat" >
                  Comprar <v-icon icon="mdi mdi-arrow-right-circle" ></v-icon>
                </v-btn>
              </v-col>
              <v-col cols="12" sm="3">
                <v-img src="/img/laptop.jpg"
                  alt="Computador portátil" cover class="img" height="300" width="100%"></v-img>
              </v-col>
            </v-row>
            <hr class="mt-2">
            <v-col>
              <v-col cols="12" sm="12">
                <v-card flat class="category mb-2">
                  <v-card-title class="subt text-center">Categorias</v-card-title>
                  <v-btn class="rounded-pill btn2 ga-1">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
                </v-card>
                <V-card flat>
                  <v-tabs v-model="tab" color="#c07d33" align-tabs="center" class="mt-4">
                    <v-tabs :value="1">
                      <v-btn class="text-none rounded-pill mr-2 btn3">Telemóveis</v-btn>
                    </v-tabs>
                    <v-tabs :value="1">
                      <v-btn class="text-none rounded-pill mr-2 btn3">Computadores</v-btn>
                    </v-tabs>
                    <v-tabs :value="1">
                      <v-btn class="text-none rounded-pill mr-2 btn3">Smartwatches</v-btn>
                    </v-tabs>
                    <v-tabs :value="1">
                      <v-btn class="text-none rounded-pill mr-2 btn3">Jogos</v-btn>
                    </v-tabs>
                    <v-tabs :value="1">
                      <v-btn class="text-none rounded-pill mr-2 btn3">Smart Home</v-btn>
                    </v-tabs>
                  </v-tabs>
                </V-card>
              </v-col>
              <v-col cols="12" sm="12" v-for="card in cardList" :key="card.id">
                <v-card flat class="category mb-2">
                  <v-card-title class="subt text-center">{{card.title}}</v-card-title>
                  <v-btn class="rounded-pill btn2 ga-1">Mais <v-icon icon='mdi mdi-arrow-right-circle'></v-icon></v-btn>
                </v-card>
                <v-row justify="center">
                  <v-col v-for="popular in populars.slice(0, card.limit)" :key="popular.id"
                    cols="12" sm="6" md="3">
                    <v-hover v-slot="{ isHovering, props }">
                      <v-card
                        v-bind="props"
                        class="mx-auto"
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
                          <v-btn class="mb-4 rounded-pill text-black" style="border: 1px solid black;" color="#059669">Comprar</v-btn>
                        </v-card>
                      </v-card>
                    </v-hover>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols="12" sm="12">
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

import Menu from '../../components/menu/Menu.vue';
import Footer from '../../components/footer.vue';
import {cardList} from '../../utils/cardTitle.ts';
import Avaliacoes from '../../components/card/avaliacoes.vue';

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
.title1{
  font-size: 50px;
  font-style: bold;
  color: #c07d33;
  /* margin-left: 100px; */
  margin-top: 70px;
}
.par1{
  color:#000;
  /* margin-left: 100px; */
  /* text-align: center; */
}
.btn1{
  /* margin-left: 160px; */
  color:#c07d33;
  background-color:"#f3f4f6" ;
  border: 1px solid black;
  height: 40px;
}
.img{
  width: 100%;
  height: 300px;
  z-index: 1;
}
.subt{
  color: #c07d33;
  font-weight: bold;
  margin-left: 600px;
  font-size: 24px;
}
.category{
  text-align: center;
  display: flex;
  justify-content: center;
}
.btn2{
  height: 30px;
  margin-left: 500px;
  color: #c07d33;
}
.btn3{
  background-color: #2c3e50;
  color: #fff;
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