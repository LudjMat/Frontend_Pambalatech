<template>
  <v-app>
    <AppMenu />
    <v-main>
      <v-container class="py-8 py-sm-10 px-4 px-sm-6">
    <div class="text-center mb-10">
      <h1 class="page-title">Os nossos serviços</h1>
      <p class="page-description">
        Soluções tecnológicas para facilitar o teu dia a dia.
      </p>
    </div>

    <v-row>
      <v-col
        v-for="service in services"
        :key="service.title"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card rounded="lg" elevation="2" class="pa-6 text-center h-100">
          <v-icon :icon="service.icon" color="#c07d33" size="55" />

          <h3 class="mt-4">{{ service.title }}</h3>

          <p class="text-grey mt-3">
            {{ service.description }}
          </p>

          <v-btn color="#c07d33" class="mt-5">
            Saber mais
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
import AppMenu from '../../components/menu/AppMenu.vue'
import Footer from '../../components/footer.vue'

const services = [
  {
    title: 'Reparação',
    icon: 'mdi-tools',
    description: 'Serviços de reparação e manutenção de equipamentos electrónicos.'
  },
  {
    title: 'Assistência técnica',
    icon: 'mdi-laptop-account',
    description: 'Apoio técnico para resolver problemas nos teus equipamentos.'
  },
  {
    title: 'Consultoria tecnológica',
    icon: 'mdi-lightbulb-on-outline',
    description: 'Orientação na escolha dos equipamentos mais adequados.'
  }
]
</script>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: clamp(24px, 5vw, 30px);
  font-weight: 700;
}
.page-description {
  color: #777;
  margin-top: 10px;
}
</style>