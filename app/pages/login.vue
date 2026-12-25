<template>
  <v-container class="login">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="12">
        <v-card class="elevation-6 mt-10">
          <v-window v-model="step">
            <v-window-item :value="1">
              <v-row>
                <v-col cols="12" sm="6" class="bg-[#2c3e50] rounded-be-circle">
                  <div class="logo-container">
                    <v-card class="logo-card" elevation="0">
                      <v-img
                        src="/img/pambalaPreto.jpeg" 
                        alt="Logo PambalaTech"
                        width="100%"
                        height="100%"
                        cover
                        class="logo-image"
                      />
                    </v-card>
                  </div>
                  <h6  class="text-sm text-start ml-3" style="color: #c07d33;">@2026 Pambalatech</h6>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-card-text class="mt-12">
                    <h4 class="text-center font-bold text-2xl">Entre em sua conta</h4>
                    <h6 class="text-center">Ao entrar em sua conta poderá realizar compras <br> e participar dos eventos.</h6>
                    <v-row align="center" justify="center">
                      <v-col cols="12" sm="10">
                        <v-text-field label="Email" autocomplete="false" class="btn mt-10" ></v-text-field>
                        <v-text-field label="Palavra-passe" autocomplete="false" type="password" class="btn mt-4 mb-4"></v-text-field>
                        <v-row>
                          <v-col cols="12" sm="7">
                            <v-checkbox label="Lembre-me" class="mt-n1" color="#2c3e50"></v-checkbox>
                          </v-col>
                          <v-col cols="12" sm="4">
                            <span class="caption blue--text">Esqueceu a palavra-passe?</span>
                          </v-col>
                        </v-row>
                        <v-btn color="#2c3e50" dark block tile class="rounded-pill text-capitalize" to="/accessCode">
                          Entrar
                        </v-btn>
                        <h5 class="text-center black--text mt-4 mb-3 ">Não possui uma conta?</h5>
                        
                          <h5 class="text-center black--text font-bold mt-4 mb-3 cursor-pointer" @click="step=2">Registar agora</h5>
                        
                        <div class="d-flex justify-space-evenly align-center mx-10 mb-10">
                          <v-btn depressed outlined >
                            <v-icon color="red">
                              mdi-google</v-icon>
                          </v-btn>
                          <v-btn depressed outlined >
                            <v-icon color="#FFC107,#F44336, #9C27B0">mdi-instagram</v-icon>
                          </v-btn>
                          <v-btn outlined depressed>
                            <v-icon color="blue">mdi-facebook</v-icon>
                          </v-btn>
                        </div>

                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-col> 
              </v-row>
            </v-window-item>
            <v-window-item :value="2">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-card-text class="mt-12">
                    <h4 class="text-center font-bold text-2xl">Registe-se na plataforma</h4>
                    <h6 class="text-center">Ao criar uma conta poderá realizar compras <br> e participar dos eventos.</h6>

                    <v-row align="center" justify="center">
                      <v-col cols="12" sm="10">
                        <v-col cols="12" sm="12" class="d-flex justify-center align-center ga-2">
                          <v-text-field label="Nome" autocomplete="false" class="btn" ></v-text-field>
                          <v-text-field label="Número de telefone" autocomplete="false" class="btn" ></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="12" class="d-flex justify-center align-center ga-2">
                          <v-text-field label="Email" autocomplete="false" type="email" class="btn" ></v-text-field>
                        </v-col>
                         <v-col cols="12" sm="12" class="d-flex justify-center align-center ga-2">
                          <v-text-field label="Palavra-passe" autocomplete="false" type="password" class="btn"></v-text-field>
                          <v-text-field label="Confirmar palavra-passe" autocomplete="false" type="password" class="btn"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="12" class="d-flex justify-center align-center ga-2">
                            <v-text-field label="Matricula" autocomplete="false" class="btn" ></v-text-field>
                            <v-text-field v-if="userType=='Vendedor'" label="NIF" autocomplete="false" class="btn" ></v-text-field>
                        </v-col>

                        <v-row class="d-flex justify-center align-center">
                          <v-col cols="12" sm="7" class="d-flex justify-center align-center">
                            <v-select label="Usuario" :items="items"  class="sel" density="comfortable"  v-model="userType" hide-details color="#2c3e50"> </v-select>
                          </v-col>
                        </v-row>
                        <v-btn color="#2c3e50" dark block tile class="rounded-pill text-capitalize" style="height: 50px;">
                          Cadastrar
                        </v-btn>
                        <h5 class="text-center black--text mt-4 mb-3 ">Já possui uma conta?</h5>
                        
                          <h5 class="text-center black--text font-bold mt-2 mb-3 cursor-pointer" @click="step=1">Entrar</h5>
                        
                        <div class="d-flex justify-space-evenly align-center mx-10 mb-10">
                          <v-btn depressed outlined color="grey">
                            <v-icon color="red">
                              mdi-google</v-icon>
                          </v-btn>
                          <v-btn depressed outlined color="grey">
                            <v-icon color="#FFC107,#F44336, #9C27B0">mdi-instagram</v-icon>
                          </v-btn>
                          <v-btn outlined depressed color="grey">
                            <v-icon color="blue">mdi-facebook</v-icon>
                          </v-btn>
                        </div>
                        <h6  class="text-sm text-center font-bold underline mt-4" >Termos de uso e serviço</h6>

                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-col>
                <v-col cols="12" sm="6" class="bg-[#2c3e50] rounded-bs-circle">
                  <div class="logo-container">
                    <v-card class="logo-card" elevation="0">
                      <v-img
                        src="/img/pambalaPreto.jpeg"
                        alt="Logo PambalaTech"
                        cover
                        class="logo-image"
                      />
                    </v-card>
                  </div>
                  <h6  class="text-sm text-end mr-3" style="color: #c07d33;">@2026 Pambalatech</h6>
                </v-col>
              </v-row>
            </v-window-item>
          </v-window>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const step = ref(1)

const userType = ref(null)
const items = ['Vendedor', 'Comprador']

const profileImage = ref(null)


</script>

<style>
.btn{
  border: 1px solid black;
  border-radius: 50px;
  height: 50px;
  margin-bottom: 5px;
  background-color: #2c3e50;
  color: white;

}
.v-application .rounded-bl-xl{
  border-bottom-left-radius: 300px !important;
  /* border-top-right-radius: 300pw !important; */
}
.v-application .rounded-br-xl{
  border-bottom-right-radius: 300px !important;

}
.sel{
  border: 1px solid black;
  border-radius: 50px;
  margin-bottom: 5px;
  background-color: #2c3e50;
  color: white;
  margin-bottom: 20px;
}
.sel :deep(.v-field) {
  background: transparent;
  box-shadow: none;
  border: none;
}

.sel :deep(.v-field__outline) {
  display: none;
}

.sel :deep(.v-field__input) {
  padding: 0;
}

.sel :deep(.v-label) {
  color: black;
}
.logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 1000px;
  padding: 180px 0;
}

.logo-card {
  width: 300px;
  height: 250px;
  background-color: #f3f4f6;
  border-radius: 20px;
  overflow: hidden;
  padding: 15px;
}

.logo-image {
  width: 100%;
  height: 100%;
  
}




</style>