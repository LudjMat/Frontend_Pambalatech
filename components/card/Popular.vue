<template>
  <v-col cols="12" sm="12" v-for="card in cardList" :key="card.id">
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
                            @click="handleBuy(popular)"
                          >
                            Comprar
                          </v-btn>
                          <v-btn
                            class="mb-4 rounded-pill text-[#c07d33]"
                            style="border: 1px solid black;"
                            
                            @click="handleBuy(popular)"
                          >
                            Ver detalhes
                          </v-btn>
                        </v-card>
                      </v-card>
                    </v-hover>
                  </v-col>
                </v-row>
              </v-col>

  <v-snackbar
    v-model="snackbar"
    color="#2c3e50"
    timeout="2500"
    location="bottom"
  >
    {{ notificationMessage }}
  </v-snackbar>
</template>

<script setup>
import { ref, computed } from 'vue'

import { cardList } from '../../utils/cardTitle.ts'
import { getHomeProducts } from '~/utils/products'

const route = useRoute()
const router = useRouter()
const { role, user, isAuthenticated } = useAuth()

const tab = ref('telemoveis')
const snackbar = ref(false)
const notificationMessage = ref('')

const populars = computed(() => getHomeProducts(role.value, user.value?.id))

function handleBuy(product) {
  if (!isAuthenticated.value) {
    router.push({
      path: '/Login',
      query: { redirect: route.fullPath }
    })
    return
  }

  notificationMessage.value = `${product.name} seleccionado.`
  snackbar.value = true
}
</script>
<style scoped>
.popular-col {
  display: flex;
}

.popular-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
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

@media (max-width: 600px) {
  .subt {
    font-size: 21px;
  }

  .category {
    gap: 6px;
  }
}
</style>