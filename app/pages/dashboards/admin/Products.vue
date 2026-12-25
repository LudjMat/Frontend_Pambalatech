<template>
  <AdminLayout>
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h2 class="page-title">Produtos</h2>
        <p class="page-subtitle">Consultar e gerir os produtos da plataforma.</p>
      </div>

      <v-btn color="#c07d33" prepend-icon="mdi-plus">
        Novo produto
      </v-btn>
    </div>

    <v-row>
      <v-col cols="12" sm="6" md="3" v-for="item in summaries" :key="item.title">
        <v-card class="pa-4" rounded="lg">
          <v-icon :icon="item.icon" color="#c07d33" size="30" />
          <h3 class="mt-2">{{ item.title }}</h3>
          <h2>{{ item.value }}</h2>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="mt-4" rounded="lg">
      <v-card-title>Todos os produtos</v-card-title>

      <v-table>
        <thead>
          <tr>
            <th>Produto</th>
            <th>Vendedor</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Estado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="6" class="text-center pa-6">
              Ainda não existem produtos para apresentar.
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '~~/components/AdminLayout.vue';

const summaries = [
  { title: 'Total de produtos', value: '--', icon: 'mdi-package-variant' },
  { title: 'Disponíveis', value: '--', icon: 'mdi-check-circle-outline' },
  { title: 'Pendentes', value: '--', icon: 'mdi-clock-outline' },
  { title: 'Indisponíveis', value: '--', icon: 'mdi-close-circle-outline' }
]
</script>