<template>
  <v-app-bar
    height="80"
    color="#2c3e50"
    scroll-behavior="elevate"
    id="inpire"
    class="rounded-b-xl"
  >
    <v-app-bar-nav-icon
      v-if="isMobile"
      class="ml-2"
      color="white"
      aria-label="Abrir menu"
      @click="drawer = !drawer"
    />

    <NuxtLink to="/LandingPageSeller" class="brand-container">
      <v-img
        src="/img/logo_pambalatech_fundo_preto.png"
        width="100%"
        height="100%"
        alt="PambalaTech"
      />
    </NuxtLink>

    <v-spacer />

    <div v-if="!isMobile" class="nav-links d-flex align-center">
      <v-btn
        v-for="item in mainMenu"
        :key="item.title"
        class="text-none expl mr-4 rounded-pill"
        variant="flat"
        :to="item.to"
      >
        {{ item.title }}
      </v-btn>

      <v-menu transition="slide-x-transition">
        <template v-slot:activator="{ props }">
          <v-btn class="text-none expl mr-4 rounded-pill" variant="flat" v-bind="props">
            Produtos
            <v-icon end>mdi-chevron-down</v-icon>
          </v-btn>
        </template>
        <v-list density="compact">
          <v-list-item
            v-for="category in productCategories"
            :key="category.title"
            :title="category.title"
            :prepend-icon="category.icon"
            :to="{ path: '/Catalogue', query: { category: category.title } }"
          />
        </v-list>
      </v-menu>

      <v-btn
        v-for="item in secondaryMenu"
        :key="item.title"
        class="text-none expl mr-4 rounded-pill"
        variant="flat"
        :to="item.to"
      >
        {{ item.title }}
      </v-btn>

      <v-text-field
        v-model="search"
        class="search-field mr-4 rounded-pill"
        rounded
        style="border: 1px solid black"
        density="compact"
        variant="solo"
        label="Procurar produtos"
        append-inner-icon="mdi-magnify"
        single-line
        hide-details
        flat
        @keyup.enter="searchProducts"
        @click:append-inner="searchProducts"
      />
    </div>

    <!-- Menu do utilizador -->
    <v-menu transition="slide-y-transition">
      <template #activator="{ props }">
        <v-avatar
          v-bind="props"
          :size="isMobile ? 40 : 55"
          class="profile-avatar mr-3 mr-md-4"
          style="cursor: pointer"
        >
          <v-img src="/img/mulherDesenho.png" cover />
        </v-avatar>
      </template>

      <v-list min-width="200">
        <v-list-item
          v-for="item in userMenu"
          :key="item.title"
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
          color="#c07d33"
        />

        <v-divider />

        <v-list-item
          prepend-icon="mdi-logout"
          title="Terminar sessão"
          to="/"
          color="#c07d33"
          @click="logout"
        />
      </v-list>
    </v-menu>
  </v-app-bar>

  <v-navigation-drawer
    v-model="drawer"
    temporary
    location="left"
    width="280"
    color="#2c3e50"
  >
    <div class="d-flex align-center justify-space-between pa-4">
      <span class="text-white font-weight-bold">Menu</span>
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

    <v-divider color="#c07d33" />

    <div class="pa-4">
      <v-text-field
        v-model="search"
        density="compact"
        rounded
        label="Procurar produtos"
        variant="solo-filled"
        flat
        hide-details
        single-line
        prepend-inner-icon="mdi-magnify"
        @keyup.enter="searchProducts"
        @click:prepend-inner="searchProducts"
      />
    </div>

    <v-list nav>
      <v-list-item
        v-for="item in mainMenu"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        color="#c07d33"
        rounded="lg"
        @click="drawer = false"
      />

      <v-list-group value="produtos">
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            title="Produtos"
            prepend-icon="mdi-package-variant"
            color="#c07d33"
            rounded="lg"
          />
        </template>

        <v-list-item
          v-for="category in productCategories"
          :key="category.title"
          :title="category.title"
          :prepend-icon="category.icon"
          :to="{ path: '/Catalogue', query: { category: category.title } }"
          color="#c07d33"
          rounded="lg"
          @click="drawer = false"
        />
      </v-list-group>

      <v-list-item
        v-for="item in secondaryMenu"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        color="#c07d33"
        rounded="lg"
        @click="drawer = false"
      />

      <v-divider class="my-3" color="grey-darken-1" />

      <v-list-item
        v-for="item in userMenu"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        color="#c07d33"
        rounded="lg"
        @click="drawer = false"
      />

      <v-divider class="my-3" color="grey-darken-1" />

      <v-list-item
        title="Terminar sessão"
        prepend-icon="mdi-logout"
        to="/"
        color="#c07d33"
        rounded="lg"
        @click="logout(); drawer = false"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import { productCategories } from '~/utils/categories'

const { logout } = useAuth()

const { mdAndDown } = useDisplay()
const isMobile = mdAndDown
const drawer = ref(false)
const search = ref('')

const mainMenu = [
  { title: 'Início', to: '/LandingPageSeller', icon: 'mdi-home-outline' },
  { title: 'Catálogo', to: '/Catalogue', icon: 'mdi-view-grid-outline' }
]

const secondaryMenu = [
  { title: 'Serviços', to: '/Services', icon: 'mdi-tools' },
  { title: 'Leilões', to: '/Auctions', icon: 'mdi-gavel' },
  { title: 'Sobre', to: '/About', icon: 'mdi-information-outline' }
]

const userMenu = [
  { title: 'Meu perfil', to: '/Profile', icon: 'mdi-account' },
  { title: 'Definições', to: '/Settings', icon: 'mdi-cog' },
  { title: 'Pedidos', to: '/Orders', icon: 'mdi-shopping' },
  { title: 'Painel', to: '/dashboards/vendedor/VendedorDashboard', icon: 'mdi-view-dashboard' },
  { title: 'Novo produto', to: '/dashboards/vendedor/Product?novo=1', icon: 'mdi-plus-circle' }
]

function searchProducts() {
  const query = search.value.trim()

  if (!query) return

  navigateTo({
    path: '/Catalogue',
    query: { search: query }
  })

  drawer.value = false
}
</script>

<style scoped>
.expl {
  color: #c07d33;
  border: 3px solid #c07d33;
  height: 30px;
  min-height: 40px !important;
  font-size: large;
}

.nav-links {
  min-width: 0;
}

.search-field {
  max-width: 220px;
}

.brand-container {
  width: 70px;
  height: 70px;
  min-width: 70px;
  flex: 0 0 65px;
  border-radius: 12px;
  padding: 4px;
  box-sizing: border-box;
  overflow: hidden;
  margin-left: 15px;
  display: block;
}

.profile-avatar {
  border: 2px solid #c07d33;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

@media (max-width: 960px) {
  .brand-container {
    width: 48px;
    height: 48px;
    min-width: 48px;
    flex: 0 0 48px;
    margin-left: 6px;
  }
}
</style>
