<template>
  <v-container class="py-10">
    <v-row align="center">
      <v-col cols="12" md="6">
        <h1 class="page-title">Sobre a PambalaTech</h1>

        <p class="text-body-1 mt-5">
          A PambalaTech é uma plataforma de comércio electrónico
          dedicada à comercialização de produtos electrónicos
          de segunda mão.
        </p>

        <p class="text-body-1 mt-4">
          O nosso objetivo é facilitar o acesso à tecnologia,
          aproximando vendedores e compradores num ambiente
          digital simples e acessível.
        </p>

        <v-btn color="#c07d33" to="/catalogo" class="mt-5">
          Explorar produtos
        </v-btn>
      </v-col>

      <v-col cols="12" md="6">
        <v-img
          src="/img/laptop.jpg"
          height="350"
          cover
          rounded="xl"
        />
      </v-col>
    </v-row>

    <v-row class="mt-12 text-center">
      <v-col cols="12" md="4">
        <v-icon size="45" color="#c07d33">mdi-target</v-icon>
        <h3 class="mt-3">Missão</h3>
        <p>Facilitar o acesso a produtos tecnológicos.</p>
      </v-col>

      <v-col cols="12" md="4">
        <v-icon size="45" color="#c07d33">mdi-eye-outline</v-icon>
        <h3 class="mt-3">Visão</h3>
        <p>Ser uma referência no comércio de electrónicos.</p>
      </v-col>

      <v-col cols="12" md="4">
        <v-icon size="45" color="#c07d33">mdi-handshake-outline</v-icon>
        <h3 class="mt-3">Valores</h3>
        <p>Confiança, transparência e acessibilidade.</p>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: 32px;
  font-weight: 800;
}
</style>