<template>
  <AdminLayout>
    <div class="mb-6">
      <h2 class="page-title">Transações</h2>
      <p class="page-subtitle">Acompanhar as operações financeiras da plataforma.</p>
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
      <v-card-title>Histórico de transações</v-card-title>

      <v-table>
        <thead>
          <tr>
            <th>Referência</th>
            <th>Comprador</th>
            <th>Vendedor</th>
            <th>Valor</th>
            <th>Data</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="6" class="text-center pa-6">
              Ainda não existem transações para apresentar.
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
  { title: 'Total de transações', value: '--', icon: 'mdi-swap-horizontal' },
  { title: 'Concluídas', value: '--', icon: 'mdi-check-circle-outline' },
  { title: 'Pendentes', value: '--', icon: 'mdi-clock-outline' }
]
</script>