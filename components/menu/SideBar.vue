<template>
  <nav>
    <v-app-bar color="#2c3e50" dark app class="line" height="70">
      <v-chip class="ma-2" color="grey darken-1" pill>Dashboard 
        <v-icon right small color="#f3f4f6"> mdi-chevron-down-circle-outline</v-icon>
      </v-chip>
      <!-- <v-chip class="ma" color="grey darken-1" pill>Produtos
        <v-icon right small color="#f3f4f6"> mdi-chevron-down-circle-outline</v-icon>
      </v-chip>
      <v-chip class="ma" color="grey darken-1" pill>Clientes
        <v-icon right small color="#f3f4f6"> mdi-chevron-down-circle-outline</v-icon>
      </v-chip>
      <v-chip class="ma" color="grey darken-1" pill>Pedidos
        <v-icon right small color="#f3f4f6"> mdi-chevron-down-circle-outline</v-icon>
      </v-chip>
      <v-chip class="ma" color="grey darken-1" pill>Vendas
        <v-icon right small color="#f3f4f6"> mdi-chevron-down-circle-outline</v-icon>
      </v-chip> -->
      <v-spacer></v-spacer>
      <v-text-field v-model="search" density="compact" rounded label="Pesquisar" variant="solo-filled" flat hide-details single-line prepend-inner-icon="mdi mdi-magnify" class=" mr-2" sm="2"/>
      <v-btn icon color="black" elevation="5" class="mr-2 rounded-circle" size="36">
        <v-icon color="white" size="20">mdi mdi-comment-text-multiple</v-icon>
      </v-btn>
      <v-btn icon color="black" elevation="5" class="mr-2 rounded-circle" size="36">
        <v-icon color="white" size="20">mdi mdi-bell</v-icon>
      </v-btn>
      <v-btn icon bg-color="#c07d33" elevation="5" class="mr-2 rounded-circle" size="large">
        <v-icon color="white" size="24">mdi mdi-account-check-outline</v-icon>
      </v-btn>
    </v-app-bar>
    <v-navigation-drawer v-model="drawer" dark app :rail="mini" :width="200" :rail-width="128" color="#2c3e50" permanent>
      <v-list v-model:selected="selectedItem" select-strategy="single-leaf" class=" d-flex flex-column ga-3">
        <v-list-item v-for="item in items" :key="item.text"  :value="item.text" :title="item.text" :prepend-icon="item.icon" elevation="3" style="background-color: #059669;" >
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

  </nav>
</template>
<script>
  export default{
    data:()=>({
      drawer: null,
      selectedItem: 0,
      items: [
        {text: 'Dashboard', icon: "mdi-view-dashboard"},
        {text: 'Produtos', icon: "mdi-package-variant"},
        {text: 'Clientes', icon: "mdi-account-group"},
        {text: 'Pedidos', icon: "mdi-cart-outline"},
        {text: 'Vendas', icon: "mdi-cash-multiple"},
        {text: 'Definiçôes', icon: "mdi-cog-outline"},
      ]
    })
  }
</script>