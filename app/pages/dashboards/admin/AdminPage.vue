<template>
  <AdminLayout>
    <div class="mb-6">
      <h2 class="page-title">Dashboard</h2>
      <p class="page-subtitle">Visão geral da plataforma PambalaTech</p>
    </div>

    <v-row>
      <v-col cols="12" sm="6" md="3" v-for="card in cards" :key="card.title">
        <v-card rounded="lg" elevation="2" class="pa-4">
          <v-icon :icon="card.icon" color="#c07d33" size="32" />
          <h3 class="mt-3">{{ card.title }}</h3>
          <h2 class="mt-2">{{ card.value }}</h2>
          <p class="text-grey">{{ card.description }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" md="8">
        <v-card rounded="lg" class="pa-4">
          <v-card-title>Atividade recente</v-card-title>
          <v-card-text>
            Ainda não existem atividades para apresentar.
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card rounded="lg" class="pa-4">
          <v-card-title>Resumo da plataforma</v-card-title>
          <v-card-text>
            Acompanhe aqui as principais atividades do sistema.
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '../../../../components/AdminLayout.vue'
const cards = [
  { title: 'Utilizadores', value: '--', icon: 'mdi-account-group', description: 'Utilizadores registados' },
  { title: 'Produtos', value: '--', icon: 'mdi-package-variant', description: 'Produtos publicados' },
  { title: 'Transações', value: '--', icon: 'mdi-cash-multiple', description: 'Transações realizadas' },
  { title: 'Admins', value: '--', icon: 'mdi-account-cog', description: 'Administradores ativos' }
]
</script>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: clamp(22px, 4vw, 26px);
  line-height: 1.25;
}
.page-subtitle {
  color: #777;
}

@media (max-width: 600px) {
  .page-title {
    font-size: 22px;
  }
}
</style>