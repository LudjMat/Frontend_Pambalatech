<template>
  <AdminLayout>
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h2 class="page-title">Administradores</h2>
        <p class="page-subtitle">Gerir os administradores da plataforma.</p>
      </div>

      <v-btn color="#c07d33" prepend-icon="mdi-plus">
        Novo administrador
      </v-btn>
    </div>

    <v-card rounded="lg" elevation="2">
      <v-card-title>Lista de administradores</v-card-title>

      <v-table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Perfil</th>
            <th>Estado</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="5" class="text-center pa-6">
              Ainda não existem administradores registados.
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </AdminLayout>
</template>
<script setup>
import AdminLayout from '~~/components/AdminLayout.vue';
</script>