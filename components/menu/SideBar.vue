<template>
  <nav>
    <v-app-bar color="#2c3e50" dark app class="line sidebar-appbar" height="70">
      <v-app-bar-nav-icon
        v-if="isMobileNav"
        class="ml-1"
        aria-label="Abrir menu"
        @click="drawer = !drawer"
      />

      <v-chip
        v-if="!isMobileNav"
        class="ma-2"
        color="grey darken-1"
        pill
      >
        {{ roleLabel }}
      </v-chip>

      <v-spacer />

      <v-text-field
        v-model="search"
        density="compact"
        rounded
        label="Pesquisar"
        variant="solo-filled"
        flat
        hide-details
        single-line
        prepend-inner-icon="mdi mdi-magnify"
        class="search-field mr-2 d-none d-sm-flex"
      />

      <v-btn
        icon
        color="black"
        elevation="5"
        class="mr-2 rounded-circle d-none d-sm-inline-flex"
        size="36"
        aria-label="Mensagens"
      >
        <v-icon color="white" size="20">mdi mdi-comment-text-multiple</v-icon>
      </v-btn>

      <v-btn
        icon
        color="black"
        elevation="5"
        class="mr-2 rounded-circle"
        size="36"
        aria-label="Notificações"
      >
        <v-icon color="white" size="20">mdi mdi-bell</v-icon>
      </v-btn>

      <div class="user">
        <v-btn icon elevation="5" class="mr-2 profile-btn" size="large">
          <v-img
            src="/img/mulherDesenho.png"
            alt="Foto de perfil"
            cover
            width="45"
            height="45"
            class="profile-image"
          />
        </v-btn>

        <div class="d-none d-md-block">
          <h4 class="user-name">Nome do usuário</h4>
          <h6 class="store">Nome da loja</h6>
        </div>
      </div>
    </v-app-bar>

    <v-navigation-drawer
      v-model="drawer"
      app
      :permanent="!isMobileNav"
      :temporary="isMobileNav"
      :rail="!isMobileNav && mini"
      :width="isMobileNav ? 260 : 220"
      :rail-width="64"
      color="#2c3e50"
      class="sidebar-drawer"
    >
      <!-- Cabeçalho mobile -->
      <div
        v-if="isMobileNav"
        class="drawer-mobile-header d-flex align-center justify-space-between pa-3"
      >
        <v-chip color="grey darken-1" pill>
          {{ roleLabel }}
        </v-chip>

        <v-btn
          icon
          variant="text"
          color="white"
          aria-label="Fechar menu"
          @click="drawer = false"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>

      <v-list-item
        v-else
        :prepend-icon="mini ? 'mdi-chevron-right' : 'mdi-chevron-left'"
        :title="mini ? '' : 'Recolher menu'"
        class="sidebar-toggle"
        @click="mini = !mini"
      />

      <v-divider class="my-2" color="#c07d33" />

      <v-list nav>
        <v-list-item
          v-for="item in menuItems"
          :key="item.text"
          :value="item.text"
          :title="(!isMobileNav && mini) ? '' : item.text"
          :prepend-icon="item.icon"
          elevation="3"
          :to="item.to"
          :active="route.path === item.to"
          class="menu-item"
          @click="handleNavigation"
        />
      </v-list>
    </v-navigation-drawer>
  </nav>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useDisplay } from 'vuetify'

const props = defineProps({
  role: {
    type: String,
    default: 'seller',
    validator: value => ['admin', 'seller', 'vendedor'].includes(value)
  }
})

const route = useRoute()
const { lgAndDown } = useDisplay()

const isMobileNav = computed(() => lgAndDown.value)
const drawer = ref(!isMobileNav.value)
const mini = ref(false)
const search = ref('')

const roleLabel = computed(() =>
  props.role === 'admin' ? 'Administrador' : 'Vendedor'
)

const sellerItems = [
  { text: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboards/vendedor/VendedorDashboard' },
  { text: 'Produtos', icon: 'mdi-package-variant', to: '/dashboards/vendedor/Product' },
  { text: 'Clientes', icon: 'mdi-account-group', to: '/dashboards/vendedor/Customer' },
  { text: 'Pedidos', icon: 'mdi-cart-outline', to: '/dashboards/vendedor/Order' },
  { text: 'Vendas', icon: 'mdi-cash-multiple', to: '/dashboards/vendedor/Sells' },
  { text: 'Definições', icon: 'mdi-cog-outline', to: '/dashboards/vendedor/Settings' }
]

const adminItems = [
  { text: 'Dashboard', icon: 'mdi-view-dashboard', to: '/dashboards/admin/AdminPage' },
  { text: 'Admins', icon: 'mdi-account-cog-outline', to: '/dashboards/admin/Admins' },
  { text: 'Publicações', icon: 'mdi-post-outline', to: '/dashboards/admin/Publishes' },
  { text: 'Produtos', icon: 'mdi-package-variant', to: '/dashboards/admin/Products' },
  { text: 'Transações', icon: 'mdi-briefcase-arrow-left-right', to: '/dashboards/admin/Exchanges' },
  { text: 'Usuários', icon: 'mdi-account-group', to: '/dashboards/admin/Users' },
  { text: 'Definições', icon: 'mdi-cog-outline', to: '/dashboards/admin/Settings' }
]

const menuItems = computed(() =>
  props.role === 'admin' ? adminItems : sellerItems
)

watch(isMobileNav, mobile => {
  drawer.value = !mobile
})

function handleNavigation() {
  if (isMobileNav.value) {
    drawer.value = false
  }
}
</script>

<style scoped>
.sidebar-appbar {
  border-bottom: 2px solid #c07d33;
}

.search-field {
  max-width: 260px;
  min-width: 140px;
  flex: 1 1 160px;
}

.sidebar-drawer {
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.drawer-mobile-header {
  background-color: #243442;
}

.sidebar-toggle {
  color: #c07d33;
  margin-top: 8px;
  cursor: pointer;
}

.menu-item {
  color: #c07d33;
  font-size: 20px;
  font-weight: bold;
}

.menu-item :deep(.v-list-item-title) {
  font-size: 16px !important;
  font-weight: bold;
}

.profile-btn {
  overflow: hidden;
  border-radius: 50%;
  flex-shrink: 0;
}

.profile-image {
  border-radius: 50%;
}

.user {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.user-name {
  color: #f3f4f6;
  font-size: 16px;
}

.store {
  color: #969696;
  font-size: 12px;
}

@media (max-width: 600px) {
  .profile-btn {
    margin-right: 4px !important;
  }
}
</style>
