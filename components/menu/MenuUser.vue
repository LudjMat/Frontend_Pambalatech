
<template>
  <v-app-bar
    height="80"
    color="#2c3e50"
    scroll-behavior="elevate"
    class="navbar rounded-b-xl px-2 px-md-4"
    elevation="2"
  >
    <!-- LOGO -->
    <NuxtLink to="/LandingPage" class="brand-container">
      <v-img
        src="/img/logo_pambalatech_fundo_preto.png"
        width="100%"
        height="100%"
        alt="PambalaTech"
      />
    </NuxtLink>

    <v-spacer />

    <!-- NAVEGAÇÃO DESKTOP -->
    <div class="desktop-menu d-none d-lg-flex align-center">

      <v-btn
        v-for="item in mainMenu"
        :key="item.title"
        :to="item.to"
        class="nav-btn text-none"
        variant="flat"
      >
        {{ item.title }}
      </v-btn>

      <!-- PRODUTOS -->
      <v-menu transition="slide-x-transition">
        <template #activator="{ props }">
          <v-btn
            v-bind="props"
            class="nav-btn text-none"
            variant="flat"
          >
            Produtos
            <v-icon end>mdi-chevron-down</v-icon>
          </v-btn>
        </template>

        <v-list min-width="200">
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
        :to="item.to"
        class="nav-btn text-none"
        variant="flat"
      >
        {{ item.title }}
      </v-btn>

      <!-- PESQUISA -->
      <v-text-field
        v-model="search"
        class="search-field"
        placeholder="Procurar produtos"
        density="compact"
        variant="solo"
        append-inner-icon="mdi-magnify"
        single-line
        hide-details
        flat
        rounded="pill"
        @keyup.enter="searchProducts"
        @click:append-inner="searchProducts"
      />

      <!-- PERFIL DESKTOP -->
      <v-menu transition="slide-y-transition">
        <template #activator="{ props }">
          <v-avatar
            v-bind="props"
            size="48"
            class="profile-avatar"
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
            color="#c07d33"
            to="/"
            @click="logout"
          />
        </v-list>
      </v-menu>
    </div>

    <!-- BOTÃO MOBILE -->
    <v-btn
      class="d-flex d-lg-none"
      icon
      variant="text"
      color="#c07d33"
      aria-label="Abrir menu"
      @click="drawer = !drawer"
    >
      <v-icon size="30">
        {{ drawer ? 'mdi-close' : 'mdi-menu' }}
      </v-icon>
    </v-btn>
  </v-app-bar>

  <!-- MENU LATERAL MOBILE -->
  <v-navigation-drawer
    v-model="drawer"
    location="right"
    temporary
    width="290"
    color="#2c3e50"
    class="mobile-drawer"
  >
    <!-- CABEÇALHO -->
    <div class="pa-5 drawer-header">
      <div class="d-flex align-center">
        <v-avatar size="50" class="profile-avatar">
          <v-img src="/img/mulherDesenho.png" cover />
        </v-avatar>

        <div class="ml-3">
          <div class="text-white font-weight-bold">
            Minha conta
          </div>
          <div class="text-grey-lighten-1 text-caption">
            PambalaTech
          </div>
        </div>
      </div>
    </div>

    <v-divider color="grey-darken-1" />

    <!-- PESQUISA MOBILE -->
    <div class="pa-4">
      <v-text-field
        v-model="search"
        placeholder="Procurar produtos"
        density="compact"
        variant="solo"
        append-inner-icon="mdi-magnify"
        hide-details
        rounded="lg"
        @keyup.enter="searchProducts"
        @click:append-inner="searchProducts"
      />
    </div>

    <!-- LINKS PRINCIPAIS -->
    <v-list
      bg-color="transparent"
      nav
      density="comfortable"
    >
      <v-list-item
        v-for="item in mainMenu"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        class="drawer-item"
        @click="drawer = false"
      />

      <!-- SUBMENU PRODUTOS -->
      <v-list-group value="produtos">
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            title="Produtos"
            prepend-icon="mdi-package-variant"
            class="drawer-item"
          />
        </template>

        <v-list-item
          v-for="category in productCategories"
          :key="category.title"
          :title="category.title"
          :prepend-icon="category.icon"
          :to="{ path: '/Catalogue', query: { category: category.title } }"
          class="drawer-subitem"
          @click="drawer = false"
        />
      </v-list-group>

      <v-list-item
        v-for="item in secondaryMenu"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        class="drawer-item"
        @click="drawer = false"
      />

      <v-divider class="my-3" color="grey-darken-1" />

      <!-- ÁREA DO UTILIZADOR -->
      <div class="px-4 py-2 text-caption text-grey-lighten-1">
        MINHA CONTA
      </div>

      <v-list-item
        v-for="item in userMenu"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        class="drawer-item"
        @click="drawer = false"
      />

      <v-list-item
        title="Terminar sessão"
        prepend-icon="mdi-logout"
        to="/"
        class="drawer-item"
        @click="logout(); drawer = false"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
import { productCategories } from '~/utils/categories'

const { logout } = useAuth()

const drawer = ref(false)
const search = ref('')

// Menu principal
const mainMenu = [
  {
    title: 'Início',
    to: '/LandingPage',
    icon: 'mdi-home-outline'
  },
  {
    title: 'Catálogo',
    to: '/Catalogue',
    icon: 'mdi-view-grid-outline'
  }
]

// Menu secundário
const secondaryMenu = [
  {
    title: 'Serviços',
    to: '/Services',
    icon: 'mdi-tools'
  },
  {
    title: 'Leilões',
    to: '/Auctions',
    icon: 'mdi-gavel'
  },
  {
    title: 'Sobre',
    to: '/About',
    icon: 'mdi-information-outline'
  }
]

// Menu do utilizador
const userMenu = [
  {
    title: 'Meu perfil',
    to: '/Profile',
    icon: 'mdi-account'
  },
  {
    title: 'Definições',
    to: '/Settings',
    icon: 'mdi-cog'
  },
  {
    title: 'Meus pedidos',
    to: '/Orders',
    icon: 'mdi-shopping'
  }
]

// Pesquisa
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
/* LOGO */
.brand-container {
  width: 65px;
  height: 65px;
  min-width: 65px;
  display: block;
  overflow: hidden;
  border-radius: 12px;
  padding: 4px;
  box-sizing: border-box;
  margin-left: 10px;
}

/* MENU DESKTOP */
.desktop-menu {
  gap: 5px;
  height: 100%;
}

.nav-btn {
  color: #c07d33;
  border: 2px solid #c07d33;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  padding-inline: 12px;
  background-color: #f3f4f6;
}

.nav-btn:hover {
  background-color: rgba(192, 125, 51, 0.15);
}

/* PESQUISA */
.search-field {
  width: 190px;
  max-width: 190px;
  margin-inline: 8px;
}

/* AVATAR */
.profile-avatar {
  border: 2px solid #c07d33;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

/* DRAWER MOBILE */
.mobile-drawer {
  border-left: 2px solid #c07d33;
  max-width: 85vw;
}

.drawer-header {
  background-color: #243442;
}

.drawer-item {
  color: white;
  margin: 4px 10px;
  border-radius: 10px;
}

.drawer-item :deep(.v-icon),
.drawer-subitem :deep(.v-icon) {
  color: #c07d33;
}

.drawer-subitem {
  color: #eeeeee;
  padding-left: 35px !important;
}

/* TABLET E ECRÃS MÉDIOS */
@media (min-width: 960px) and (max-width: 1264px) {
  .brand-container {
    width: 58px;
    height: 58px;
    min-width: 58px;
  }
}

/* TELEMÓVEIS */
@media (max-width: 600px) {
  .brand-container {
    width: 55px;
    height: 55px;
    min-width: 55px;
  }
}
</style>
