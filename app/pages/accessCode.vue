<template>
  <v-container class="d-flex align-center justify-center">
    <v-card  width="60%" min-height="350" class="pa-4 rounded-xl" style="background-color: #2c3e50; display: flex; align-items: center; justify-content: center; flex-direction: column;" elevation="6">
      <v-icon icon="mdi-lock" size="30" color="#c07d33"></v-icon>
      <v-card-title class="text-center text-[#f3f4f6]">
        Código de verificação
      </v-card-title>
      <v-card-subtitle class="text-[#f3faf5]">Insira o código de verificação para acessar a sua conta</v-card-subtitle>
      <div class="d-flex gap-2 mt-4">
        <v-text-field v-for="n in 8" :key="n" maxlength="1" type="text" variant="plain" color="black" class="code-number"/>
      </div>
      <v-card-subtitle class="text-[#f3faf5] mt-4">Não recebeu o código?</v-card-subtitle>
      <div style="display: flex; gap: 8px;">
        <v-btn class="btn mt-4" elevation="10" to="/landingPage">Validar</v-btn>
        <v-btn class="btn mt-4" elevation="10">Reenviar código</v-btn>
      </div>

    </v-card>
  </v-container>
</template>

<style scoped>
.v-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.v-text-field{
  width: 40px;
  height: 50px;
}
.code-number :deep(.v-field) {
  border: 3px solid #c07d33;
  border-radius: 8px;
  min-height: 50px;
  background-color: transparent;
}
.code-number :deep(input){
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  color: #f3f4f6;
  padding: 0;
}
.btn{
  text-transform: capitalize;
  background-color: #059669;
  color: #f3f4f6;
  font-size: 16px;
  font-weight: bold;
  border-radius: 15px;
}
</style>