<template>
  <AdminLayout>
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h2 class="page-title">Publicações</h2>
        <p class="page-subtitle">Gerir e moderar as publicações.</p>
      </div>

      <v-btn color="#c07d33" prepend-icon="mdi-plus">
        Nova publicação
      </v-btn>
    </div>

    <v-row>
      <v-col cols="12" sm="4" v-for="item in summaries" :key="item.title">
        <v-card class="pa-4" rounded="lg">
          <v-icon :icon="item.icon" color="#c07d33" size="30" />
          <h3 class="mt-2">{{ item.title }}</h3>
          <h2>{{ item.value }}</h2>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="mt-4" rounded="lg">
      <v-card-title>Publicações recentes</v-card-title>
      <v-card-text>
        Não existem publicações para apresentar.
      </v-card-text>
    </v-card>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '~~/components/AdminLayout.vue';

const summaries = [
  { title: 'Publicações', value: '--', icon: 'mdi-post-outline' },
  { title: 'Pendentes', value: '--', icon: 'mdi-clock-outline' },
  { title: 'Removidas', value: '--', icon: 'mdi-delete-outline' }
]
</script>