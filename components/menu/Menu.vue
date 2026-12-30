
<template>
  <v-app-bar
    height="80"
    color="#2c3e50"
    scroll-behavior="elevate"
    class="navbar rounded-b-xl px-2 px-md-4"
    elevation="2"
  >
    <!-- LOGO -->
    <NuxtLink to="/" class="brand-container">
      <v-img
        src="/img/logo_pambalatech_fundo_preto.png"
        width="100%"
        height="100%"
        alt="PambalaTech"
      />
    </NuxtLink>

    <v-spacer />

    <!-- MENU DESKTOP -->
    <div class="desktop-menu d-none d-lg-flex align-center">

      <v-btn
        v-for="item in menuItems"
        :key="item.title"
        class="nav-btn text-none mr-2"
        variant="text"
        :to="item.to"
      >
        {{ item.title }}
      </v-btn>

      <!-- MENU PRODUTOS -->
      <v-menu>
        <template #activator="{ props }">
          <v-btn
            class="nav-btn text-none mr-2"
            variant="text"
            v-bind="props"
          >
            Produtos
            <v-icon end>mdi-chevron-down</v-icon>
          </v-btn>
        </template>

        <v-list density="compact" style="background-color: #2c3e50; border-radius: 20px;" >
          <v-list-item
            v-for="category in productCategories"
            :key="category.title"
            :title="category.title"
            :prepend-icon="category.icon"
            :to="{ path: '/Catalogue', query: { category: category.title } }" style="color: #c07d33;"
          />
        </v-list>
      </v-menu>

      <v-btn
        class="nav-btn text-none mr-2"
        variant="text"
        to="/Services"
      >
        Serviços
      </v-btn>

      <v-btn
        class="nav-btn text-none mr-3"
        variant="text"
        to="/About"
      >
        Sobre
      </v-btn>

      <!-- PESQUISA DESKTOP -->
      <v-text-field
        v-model="search"
        class="search-field mr-3"
        placeholder="Procurar produtos"
        density="compact"
        variant="solo"
        append-inner-icon="mdi-magnify"
        hide-details
        single-line
        rounded="pill"
        @keyup.enter="searchProducts"
        @click:append-inner="searchProducts"
      />

      <!-- LOGIN -->
      <v-btn
        class="login-btn text-none"
        variant="flat"
        to="/Login"
      >
        Entrar
        <v-icon end>mdi-login</v-icon>
      </v-btn>
    </div>

    <!-- BOTÃO MOBILE -->
    <div class="mobile-menu d-flex d-lg-none align-center">
      <v-btn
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
    </div>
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
    <div class="drawer-header pa-5">
      <div class="d-flex align-center">
        <v-avatar size="48" rounded="lg">
          <v-img src="/img/logo_pambalatech_fundo_preto.png" alt="PambalaTech" />
        </v-avatar>

        <div class="ml-3">
          <div class="text-white font-weight-bold">
            PambalaTech
          </div>
          <div class="text-caption text-grey-lighten-1">
            Tecnologia ao teu alcance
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

    <!-- LINKS -->
    <v-list
      bg-color="transparent"
      nav
      density="comfortable"
    >
      <v-list-item
        v-for="item in menuItems"
        :key="item.title"
        :to="item.to"
        :prepend-icon="item.icon"
        :title="item.title"
        class="drawer-item"
        @click="drawer = false"
      />

      <!-- PRODUTOS -->
      <v-list-group value="produtos">
        <template #activator="{ props }">
          <v-list-item
            v-bind="props"
            prepend-icon="mdi-package-variant"
            title="Produtos"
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
        title="Serviços"
        prepend-icon="mdi-tools"
        to="/Services"
        class="drawer-item"
        @click="drawer = false"
      />

      <v-list-item
        title="Sobre"
        prepend-icon="mdi-information-outline"
        to="/About"
        class="drawer-item"
        @click="drawer = false"
      />
    </v-list>

    <template #append>
      <div class="pa-4">
        <v-btn
          block
          color="#c07d33"
          rounded="lg"
          size="large"
          to="/Login"
          @click="drawer = false"
        >
          Entrar
          <v-icon end>mdi-login</v-icon>
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
import { productCategories } from '~/utils/categories'

const drawer = ref(false)
const search = ref('')

const menuItems = [
  {
    title: 'Início',
    to: '/',
    icon: 'mdi-home-outline'
  },
  {
    title: 'Catálogo',
    to: '/Catalogue',
    icon: 'mdi-view-grid-outline'
  }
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
  height: 100%;
}

.nav-btn {
  color: #c07d33;
  font-size: 15px;
  font-weight: 600;
  border-radius: 25px;
  background-color: #f3f4f6;
  border: 2px solid #c07d33;
}

.nav-btn:hover {
  background-color: rgba(192, 125, 51, 0.15);
}

/* PESQUISA */
.search-field {
  width: 350px;
  max-width: 400px;
}

/* LOGIN */
.login-btn {
  background-color: #f3f4f6;
  color: #c07d33;
  border-radius: 25px;
  font-weight: 600;
  min-width: 105px;
  border: 2px solid #c07d33;
}

.login-btn:hover {
  background-color: #c07c3348;
}

/* MENU MOBILE */
.mobile-drawer {
  border-left: 2px solid #c07d33;
  max-width: 85vw;
}

.drawer-header {
  background-color: #243442;
}

.drawer-item {
  color: #f3f4f6;
  margin: 4px 10px;
  border-radius: 10px;
}

.drawer-item :deep(.v-icon) {
  color: #c07d33;
}

.drawer-subitem {
  color: #c07d33;
  padding-left: 35px !important;
}

/* RESPONSIVIDADE */
@media (max-width: 600px) {
  .brand-container {
    width: 55px;
    height: 55px;
    min-width: 55px;
  }
}

</style>
