<template>
  <AdminLayout>
    <div class="mb-6">
      <h2 class="page-title">Definições</h2>
      <p class="page-subtitle">Configurações gerais da plataforma PambalaTech.</p>
    </div>

    <v-row>
      <v-col cols="12" md="6">
        <v-card rounded="lg" class="pa-4">
          <v-card-title>
            <v-icon class="mr-2" color="#c07d33">mdi-store-cog</v-icon>
            Dados da plataforma
          </v-card-title>

          <v-text-field label="Nome da plataforma" model-value="PambalaTech" />
          <v-text-field label="Email de contacto" placeholder="email@exemplo.com" />
          <v-text-field label="Contacto telefónico" placeholder="+244" />

          <v-btn color="#c07d33" block>
            Guardar alterações
          </v-btn>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card rounded="lg" class="pa-4">
          <v-card-title>
            <v-icon class="mr-2" color="#c07d33">mdi-shield-lock-outline</v-icon>
            Segurança
          </v-card-title>

          <v-switch label="Autenticação de dois fatores" color="#c07d33" />
          <v-switch label="Notificações de segurança" color="#c07d33" />
          <v-switch label="Aprovação de novos vendedores" color="#c07d33" />

        </v-card>
      </v-col>
    </v-row>
  </AdminLayout>
</template>
<script setup>
import AdminLayout from '~~/components/AdminLayout.vue';
</script>