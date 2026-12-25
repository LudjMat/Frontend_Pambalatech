<template>
  <v-app>
    <MenuUser />

    <v-main>
      <slot />
    </v-main>

    <Footer />
  </v-app>
</template>

<script setup>
import MenuUser from '~/components/menu/MenuUser.vue'
import Footer from '~/components/footer/Footer.vue'
</script>

<!-- <template>
  <v-app :style="{background: $vuetify.theme.themes.light.colors.primary}">
    <slot/>
  </v-app>
</template> -->

<!-- <div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
  
</div> -->
