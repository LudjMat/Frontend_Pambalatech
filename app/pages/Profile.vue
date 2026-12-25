<template>
  <v-container class="py-8">
    <h1 class="page-title mb-6">Meu perfil</h1>

    <v-card rounded="lg" elevation="2" class="pa-5">
      <div class="d-flex align-center ga-4 mb-6">
        <v-avatar size="90">
          <v-img src="/img/mulherDesenho.png" cover />
        </v-avatar>

        <div>
          <h2>Nome do utilizador</h2>
          <p class="text-grey">Conta PambalaTech</p>
          <v-btn color="#c07d33" size="small" class="mt-2">
            Alterar fotografia
          </v-btn>
        </div>
      </div>

      <v-divider class="mb-5" />

      <v-row>
        <v-col cols="12" md="6">
          <v-text-field label="Nome completo" placeholder="Nome do utilizador" />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field label="Email" placeholder="email@exemplo.com" />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field label="Telefone" placeholder="+244" />
        </v-col>

        <v-col cols="12" md="6">
          <v-text-field label="Endereço" placeholder="Província / Município" />
        </v-col>
      </v-row>

      <v-btn color="#c07d33">
        Guardar alterações
      </v-btn>
    </v-card>
  </v-container>
</template>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: 28px;
}
</style>