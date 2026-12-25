<template>
  <nav>
    <v-app-bar color="#2c3e50" dark app class="line" height="70">
      <v-chip class="ma-2" color="grey darken-1" pill>
        {{role== 'admin' ? 'Administrador' : 'Vendedor'  }}
      </v-chip>
      <v-spacer></v-spacer>
      <v-text-field v-model="search" density="compact" rounded label="Pesquisar" variant="solo-filled" flat hide-details single-line prepend-inner-icon="mdi mdi-magnify" class=" mr-2" sm="2"/>
      <v-btn icon color="black" elevation="5" class="mr-2 rounded-circle" size="36">
        <v-icon color="white" size="20">mdi mdi-comment-text-multiple</v-icon>
      </v-btn>
      <v-btn icon color="black" elevation="5" class="mr-2 rounded-circle" size="36">
        <v-icon color="white" size="20">mdi mdi-bell</v-icon>
      </v-btn>
      <div class="user">
        <v-btn icon elevation="5" class="mr-2 profile-btn" size="large">
          <!-- <v-icon color="white" size="24">mdi mdi-account-check-outline</v-icon> -->
          <v-img
            src="/img/mulherDesenho.png"
            alt="Foto de perfil"
            cover
            width="45"
            height="45"
            class="profile-image"/>
        </v-btn>
        <div>
          <h4 class="user-name">Nome do usuário</h4>
          <h6 class="store">Nome da loja</h6>
        </div>
      </div>
    </v-app-bar>
    <v-navigation-drawer v-model="drawer" app :rail="mini" :width="200" :rail-width="60" color="#2c3e50" permanent>
        <v-list-item :prepend-icon="mini? 'mdi-chevron-right' : 'mdi-chevron-left'" :tile="mini ? '':'Recolher menu'" @click="mini = !mini" class="sidebar-toggle""/>

        <v-divider class="my-2" color="#c07d33"/>

      <v-list nav>
        <v-list-item
         v-for="item in menuItems"
        :key="item.text"  
        :value="item.text" 
        :title="mini ? '' : item.text" 
        :prepend-icon="item.icon" 
        elevation="3" 
        :to="item.to" 
        :active="route.path === item.to" 
        class="menu-item" >
        </v-list-item>
      </v-list>
      
    </v-navigation-drawer>

  </nav>
</template>
<script>
  export default{
    props:{
      role:{
        type: String,
        default: 'seller',
        validator: value => ['admin', 'seller'].includes(value)
      }
    },

    data:()=>({
      drawer: null,
      mini: false,
      search: '',
      selectedItem: ['Dashboard'],
      sellerItems: [
        {text: 'Dashboard', icon: "mdi-view-dashboard", to: "/dashboards/vendedor/VendedorDashboard"},
        {text: 'Produtos', icon: "mdi-package-variant", to:'/dashboards/vendedor/Product'},
        {text: 'Clientes', icon: "mdi-account-group", to:'/dashboards/vendedor/Customer'},
        {text: 'Pedidos', icon: "mdi-cart-outline", to:'/dashboards/vendedor/Order'},
        {text: 'Vendas', icon: "mdi-cash-multiple", to:'/dashboards/vendedor/Sells'},
        {text: 'Definiçôes', icon: "mdi-cog-outline", to:'/dashboards/vendedor/Settings'},
      ],
      adminItems:[
        {text: 'Dashboard', icon: 'mdi-view-dashboard', to:'/dashboards/admin/AdminPage'},
        {text: 'Admins', icon: 'mdi-account-cog-outline', to:'/dashboards/admin/Admins'},
        {text: 'Publicações', icon: 'mdi-post-outline', to:'/dashboards/admin/Publishes'},
        {text: 'Produtos', icon: 'mdi-package-variant', to:'/dashboards/admin/Products'},
        {text: 'Transações', icon: 'mdi-briefcase-arrow-left-right ', to:'/dashboards/admin/Exchanges'},
        {text: 'Usuários', icon: 'mdi-account-group', to:'/dashboards/admin/Users'},
        {text: 'Definições', icon: 'mdi-cog-outline', to:'/dashboards/admin/Settings'},

      ]
    }),
    computed:{
      menuItems(){
        return this.role === 'admin' ? this.adminItems : this.sellerItems
      },
      route(){
        return this.$route
      }
    }
  }
</script>
<style scoped>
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
.menu-item :deep(.v-list-item-title){
  font-size: 16px !important;
  font-weight: bold;
}
.profile-btn {
  overflow: hidden;
  border-radius: 50%;
}

.profile-image {
  border-radius: 50%;
}

.user {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.user-name{
  color: #f3f4f6;
  font-size: 16px;
}
.store{
  color: #969696;
  font-size: 12px;
}
</style>