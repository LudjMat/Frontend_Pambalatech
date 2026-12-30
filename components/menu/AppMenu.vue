<template>
  <MenuVendedor v-if="isSeller" />
  <MenuUser v-else-if="isAuthenticated" />
  <Menu v-else />
</template>

<script setup>
import Menu from './Menu.vue'
import MenuUser from './MenuUser.vue'
import MenuVendedor from './MenuVendedor.vue'

const { isSeller, isAuthenticated } = useAuth()
</script>
