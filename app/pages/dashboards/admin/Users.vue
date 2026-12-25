<template>
  <AdminLayout>
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h2 class="page-title">Utilizadores</h2>
        <p class="page-subtitle">Gerir os utilizadores registados na plataforma.</p>
      </div>

      <v-btn color="#c07d33" prepend-icon="mdi-account-plus">
        Novo utilizador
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
      <v-card-title>Lista de utilizadores</v-card-title>

      <v-table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Tipo</th>
            <th>Data de registo</th>
            <th>Estado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="6" class="text-center pa-6">
              Ainda não existem utilizadores para apresentar.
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
  { title: 'Total de utilizadores', value: '--', icon: 'mdi-account-group' },
  { title: 'Vendedores', value: '--', icon: 'mdi-store' },
  { title: 'Compradores', value: '--', icon: 'mdi-account-outline' }
]
</script>