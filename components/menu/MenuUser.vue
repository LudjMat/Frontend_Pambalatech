<template>
  <v-app-bar height="80" color="#2c3e50" scroll-behavior="elevate" id="inpire" class="rounded-b-xl">
    <div class="brand-container">
      <v-img
        src="/img/pambalaPreto.jpeg"
        width="100%"
        height="100%"
        cover
      />
    </div>
    <v-spacer></v-spacer>
    <v-menu transition="slide-x-transition">
      <template v-slot:activator="{props}">
        <v-btn to="/LandingPage" class="text-none expl mr-8 rounded-pill" variant="flat" v-bind="props">Ínicio</v-btn>
      </template>
    </v-menu>
    <v-menu transition="slide-x-transition">
      <template v-slot:activator="{props}">
        <v-btn to="/Catalogue" class="text-none expl mr-8 rounded-pill" variant="flat" v-bind="props">Catálogo</v-btn>
      </template>
    </v-menu>
    <v-menu transition="slide-x-transition">
      <template v-slot:activator="{props}">
        <v-btn class="text-none expl mr-8 rounded-pill" variant="flat" v-bind="props">Produtos</v-btn>
      </template>
      <v-list>
        <v-list-item>
          <v-list-item-title to="/product/mostSeller">Mais vendidos</v-list-item-title>
          <v-list-item-title to="/product/recommendations">Recomendacoes</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <v-menu transition="slide-x-transition">
      <template v-slot:activator="{props}">
        <v-btn to="/Services" class="text-none expl mr-8 rounded-pill" variant="flat" v-bind="props">Serviços</v-btn>
      </template>
    </v-menu>
    <v-menu transition="slide-x-transition">
      <template v-slot:activator="{props}">
        <v-btn to="/Auctions" class="text-none expl mr-8 rounded-pill" variant="flat" v-bind="props">Leilões</v-btn>
      </template>
    </v-menu>
    <v-menu transition="slide-x-transition">
      <template v-slot:activator="{props}">
        <v-btn to="/About" class="text-none expl mr-8 rounded-pill " variant="flat" v-bind="props">Sobre</v-btn>
      </template>
    </v-menu>
     <v-text-field class="mr-8 rounded-pill" rounded style="border: 1px solid black;" density="compact" variant="solo" label="Procurar produtos" append-inner-icon="mdi-magnify" single-line hide-details flat></v-text-field>
        <!-- Menu do utilizador -->
        <v-menu transition="slide-y-transition">
          <template #activator="{ props }">
            <v-avatar
              v-bind="props"
              size="55"
              class="profile-avatar mr-4"
              style="cursor: pointer;"
            >
              <v-img
                src="/img/mulherDesenho.png"
                cover
              />
            </v-avatar>
          </template>

          <v-list min-width="200">
            <v-list-item
              prepend-icon="mdi-account"
              title="Meu perfil"
              value="perfil"
              color="#c07d33" to="/Profile"
            />

            <v-list-item
              prepend-icon="mdi-cog"
              title="Definições"
              value="definicoes"
              color="#c07d33" to="/Settings"
            />

            <v-list-item
              prepend-icon="mdi-shopping"
              title="Meus pedidos"
              value="pedidos"
              color="#c07d33" to="Orders"
            />

            <v-divider />

            <v-list-item
              prepend-icon="mdi-logout"
              title="Terminar sessão"
              value="logout"
              color="#c07d33" to="/"
            />
          </v-list>
        </v-menu>
  </v-app-bar>
</template>

<script setup>
</script>
<style scoped>
.expl{
  color: #c07d33;
  border: 3px solid #c07d33;
  height: 30px;
  min-height: 40px !important;
  font-size: large;
}
.btn1{
  border-radius: 15px;
}

.brand-container {
  width: 70px;
  height: 70px;
  min-width: 70px;
  flex: 0 0 65px;

  border-radius: 50%;
  overflow: hidden;
  margin-left: 15px;
}
.profile-avatar {
  border: 2px solid #c07d33;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}
</style>