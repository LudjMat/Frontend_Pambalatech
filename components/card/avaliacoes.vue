<template>
  <v-row justify="center">
    <v-col
      v-for="avpopular in avpopulars"
      :key="avpopular.Userid"
      cols="12"
      sm="6"
      md="3"
    >
      <v-hover v-slot="{ isHovering, props }">
        <v-card
          v-bind="props"
          class="mx-auto d-flex align-center pa-3"
          max-width="400"
        >
          <div class="avatar-container">
            <v-img
              :src="avpopular.Userimage"
              cover
              width="100%"
              height="100%"
            />
          </div>

          <div>
            <v-card-title>
              {{ avpopular.Username }}
            </v-card-title>

            <v-card-subtitle>
              {{ avpopular.Userdescription }}
            </v-card-subtitle>

            <v-card-text style="color: #c07d33;">
              {{ avpopular.Userstars }}
            </v-card-text>
          </div>
        </v-card>
      </v-hover>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref } from 'vue'

import MenuUser from '../../components/menu/MenuUser.vue'
import Footer from '../../components/footer.vue'



const tab = ref('telemoveis')

const avpopulars = ref([
  {
    Userid: 1,
    Username: 'Ana',
    Userimage: '/img/laptop.jpg',
    Userdescription: 'Descrição',
    Userstars: 'Avaliação'
  },
  {
    Userid: 2,
    Username: 'Ana',
    Userimage: '/img/laptop.jpg',
    Userdescription: 'Descrição',
    Userstars: 'Avaliação'
  },
  {
    Userid: 3,
    Username: 'Ana',
    Userimage: '/img/laptop.jpg',
    Userdescription: 'Descrição',
    Userstars: 'Avaliação'
  },
  {
    Userid: 4,
    Username: 'Ana',
    Userimage: '/img/laptop.jpg',
    Userdescription: 'Descrição',
    Userstars: 'Avaliação'
  },
])
</script>

<style scoped>
.avatar-container {
  width: 80px;
  height: 80px;
  min-width: 80px;
  flex: 0 0 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #333;
}
</style>