<template>
  <v-app>
    <AppMenu />
    <v-main>
      <v-container fluid class="pa-4 pa-sm-6">
    <h1 class="page-title">Meus pedidos</h1>
    <p class="text-grey mb-6">
      Consulta e acompanha as tuas compras.
    </p>

    <v-card rounded="lg" elevation="2">
      <v-tabs v-model="tab" color="#c07d33" show-arrows>
        <v-tab value="todos">Todos</v-tab>
        <v-tab value="pendentes">Pendentes</v-tab>
        <v-tab value="concluidos">Concluídos</v-tab>
        <v-tab value="cancelados">Cancelados</v-tab>
      </v-tabs>

      <v-divider />

      <v-window v-model="tab">
        <v-window-item
          v-for="item in tabs"
          :key="item.value"
          :value="item.value"
        >
          <v-card-text class="text-center pa-6 pa-sm-10">
            <v-icon size="55" color="#c07d33">
              mdi-shopping-outline
            </v-icon>

            <h3 class="mt-4">Nenhum pedido encontrado</h3>

            <p class="text-grey mt-2">
              Os teus pedidos aparecerão aqui.
            </p>

            <v-btn color="#c07d33" class="mt-4" to="/Catalogue">
              Explorar catálogo
            </v-btn>
          </v-card-text>
        </v-window-item>
      </v-window>
    </v-card>
      </v-container>
    </v-main>
    <Footer />
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import AppMenu from '../../components/menu/AppMenu.vue'
import Footer from '../../components/footer.vue'

const tab = ref('todos')

const tabs = [
  { value: 'todos' },
  { value: 'pendentes' },
  { value: 'concluidos' },
  { value: 'cancelados' }
]
</script>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: clamp(24px, 5vw, 28px);
}
</style>