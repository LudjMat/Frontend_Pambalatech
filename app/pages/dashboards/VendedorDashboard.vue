<template>
  <v-app>
    <Sidebar/>
    <v-main>
     <NuxtPage/>
    </v-main>
  </v-app>
</template>

<script setup>
  import Sidebar from '../../../components/menu/SideBar.vue'
</script>