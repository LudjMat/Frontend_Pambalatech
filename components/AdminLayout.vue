<template>
  <v-app>
    <Sidebar role="admin" />

    <v-main class="admin-main">
      <v-container fluid class="pa-6">
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>
<script setup>
import Sidebar from '../components/menu/SideBar.vue'
</script>

<style scoped>
.admin-main {
  background-color: #f3f4f6;
  min-height: 100vh;
}
</style>