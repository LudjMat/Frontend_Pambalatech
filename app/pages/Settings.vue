<template>
  <v-app>
    <AppMenu />
    <v-main>
      <v-container class="py-6 py-sm-8 px-4 px-sm-6">
    <h1 class="page-title mb-6">Definições</h1>

    <v-row>
      <v-col cols="12" md="6">
        <v-card rounded="lg" class="pa-5">
          <h3 class="mb-4">
            <v-icon color="#c07d33">mdi-account-cog</v-icon>
            Conta
          </h3>

          <v-switch
            v-model="notifications"
            label="Receber notificações"
            color="#c07d33"
          />

          <v-switch
            v-model="newsletter"
            label="Receber newsletter"
            color="#c07d33"
          />
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card rounded="lg" class="pa-5">
          <h3 class="mb-4">
            <v-icon color="#c07d33">mdi-lock-outline</v-icon>
            Segurança
          </h3>

          <v-text-field
            label="Palavra-passe atual"
            type="password"
          />

          <v-text-field
            label="Nova palavra-passe"
            type="password"
          />

          <v-btn color="#c07d33" block>
            Alterar palavra-passe
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
      </v-container>
    </v-main>
    <Footer />
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import AppMenu from '../../components/menu/AppMenu.vue'
import Footer from '../../components/footer.vue'

const notifications = ref(true)
const newsletter = ref(false)
</script>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: clamp(24px, 5vw, 28px);
}
</style>