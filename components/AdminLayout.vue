<template>
  <v-app>
    <Sidebar role="admin" />

    <v-main class="admin-main">
      <v-container fluid class="pa-3 pa-sm-5 pa-md-6 admin-container">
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
  max-width: 100%;
}

.admin-container {
  max-width: 100%;
}

.admin-main :deep(.page-title) {
  color: #2c3e50;
  font-size: clamp(22px, 4vw, 26px);
  line-height: 1.25;
}

.admin-main :deep(.page-subtitle) {
  color: #777;
}

.admin-main :deep(.page-header) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.admin-main :deep(.v-table__wrapper) {
  overflow-x: auto;
}

.admin-main :deep(.v-table) {
  white-space: nowrap;
}

@media (max-width: 600px) {
  .admin-main :deep(.page-header) {
    align-items: flex-start;
    flex-direction: column;
  }

  .admin-main :deep(.page-header > .v-btn) {
    width: 100%;
  }

  .admin-main :deep(.v-card-title) {
    white-space: normal;
    font-size: 1.05rem;
  }
}
</style>