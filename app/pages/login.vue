<template>
  <v-container class="login pa-3 pa-sm-6">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="12">
        <v-card class="elevation-6 mt-4 mt-sm-10 login-card">
          <v-window v-model="step">
            <v-window-item :value="1">
              <v-row>
                <v-col cols="12" sm="6" class="bg-[#2c3e50] rounded-be-circle login-side">
                  <div class="logo-container">
                    <v-card class="logo-card" elevation="0">
                      <v-img
                        src="/img/logo_pambalatech_fundo_branco.png"
                        alt="Logo PambalaTech"
                        width="100%"
                        height="100%"
                        class="logo-image"
                      />
                    </v-card>
                  </div>
                  <h6  class="text-sm text-start ml-3" style="color: #c07d33;">@2026 Pambalatech</h6>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-card-text class="mt-6 mt-sm-12">
                    <h4 class="text-center font-bold text-2xl">Entre em sua conta</h4>
                    <h6 class="text-center">Ao entrar em sua conta poderá realizar compras <br class="d-none d-sm-inline"> e participar dos eventos.</h6>
                    <v-row align="center" justify="center">
                      <v-col cols="12" sm="10">
                        <v-text-field v-model="loginEmail" label="Email" autocomplete="false" class="btn mt-6 mt-sm-10" ></v-text-field>
                        <v-text-field v-model="loginPassword" label="Palavra-passe" autocomplete="false" type="password" class="btn mt-4 mb-4"></v-text-field>
                        <v-row align="center">
                          <v-col cols="12" sm="7">
                            <v-checkbox label="Lembre-me" class="mt-n1" color="#2c3e50"></v-checkbox>
                          </v-col>
                          <v-col cols="12" sm="5" class="text-sm-right">
                            <span class="caption blue--text">Esqueceu a palavra-passe?</span>
                          </v-col>
                        </v-row>
                        <v-btn color="#2c3e50" dark block tile class="rounded-pill text-capitalize" @click="submitLogin">
                          Entrar
                        </v-btn>
                        <h5 class="text-center black--text mt-4 mb-3 ">Não possui uma conta?</h5>
                        
                          <h5 class="text-center black--text font-bold mt-4 mb-3 cursor-pointer" @click="step=2">Registar agora</h5>
                        
                        <div class="social-row">
                          <v-btn depressed outlined aria-label="Entrar com Google">
                            <SocialIcon name="google" :size="24" />
                          </v-btn>
                          <v-btn depressed outlined aria-label="Entrar com Instagram">
                            <SocialIcon name="instagram" :size="24" />
                          </v-btn>
                          <v-btn outlined depressed aria-label="Entrar com Facebook">
                            <SocialIcon name="facebook" :size="24" />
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
                  <v-card-text class="mt-6 mt-sm-12">
                    <h4 class="text-center font-bold text-2xl">Registe-se na plataforma</h4>
                    <h6 class="text-center">Ao criar uma conta poderá realizar compras <br class="d-none d-sm-inline"> e participar dos eventos.</h6>

                    <v-row align="center" justify="center">
                      <v-col cols="12" sm="10">
                        <v-col cols="12" sm="12" class="field-row d-flex justify-center align-center ga-2">
                          <v-text-field v-model="registerName" label="Nome" autocomplete="false" class="btn" ></v-text-field>
                          <v-text-field v-model="registerPhone" label="Número de telefone" autocomplete="false" class="btn" ></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="12" class="field-row d-flex justify-center align-center ga-2">
                          <v-text-field v-model="registerEmail" label="Email" autocomplete="false" type="email" class="btn" ></v-text-field>
                        </v-col>
                         <v-col cols="12" sm="12" class="field-row d-flex justify-center align-center ga-2">
                          <v-text-field v-model="registerPassword" label="Palavra-passe" autocomplete="false" type="password" class="btn"></v-text-field>
                          <v-text-field v-model="registerConfirm" label="Confirmar palavra-passe" autocomplete="false" type="password" class="btn"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="12" class="field-row d-flex justify-center align-center ga-2">
                            <v-text-field v-model="registerMatricula" label="Matricula" autocomplete="false" class="btn" ></v-text-field>
                            <v-text-field v-if="userType=='Vendedor'" v-model="registerNif" label="NIF" autocomplete="false" class="btn" ></v-text-field>
                        </v-col>

                        <v-row class="d-flex justify-center align-center">
                          <v-col cols="12" sm="7" class="d-flex justify-center align-center">
                            <v-select label="Usuario" :items="items"  class="sel" density="comfortable"  v-model="userType" hide-details color="#2c3e50"> </v-select>
                          </v-col>
                        </v-row>
                        <v-btn color="#2c3e50" dark block tile class="rounded-pill text-capitalize" style="height: 50px;" @click="submitRegister">
                          Cadastrar
                        </v-btn>
                        <h5 class="text-center black--text mt-4 mb-3 ">Já possui uma conta?</h5>
                        
                          <h5 class="text-center black--text font-bold mt-2 mb-3 cursor-pointer" @click="step=1">Entrar</h5>
                        
                        <div class="social-row">
                          <v-btn depressed outlined color="white" aria-label="Registar com Google">
                            <SocialIcon name="google" :size="24" />
                          </v-btn>
                          <v-btn depressed outlined color="white" aria-label="Registar com Instagram">
                            <SocialIcon name="instagram" :size="24" />
                          </v-btn>
                          <v-btn outlined depressed color="white" aria-label="Registar com Facebook">
                            <SocialIcon name="facebook" :size="24" />
                          </v-btn>
                        </div>
                        <h6  class="text-sm text-center font-bold underline mt-4" >Termos de uso e serviço</h6>

                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-col>
                <v-col cols="12" sm="6" class="bg-[#2c3e50] rounded-bs-circle login-side">
                  <div class="logo-container">
                    <v-card class="logo-card" elevation="0">
                      <v-img
                        src="/img/logo_pambalatech_fundo_branco.png"
                        alt="Logo PambalaTech"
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
import { safeRedirectPath } from '~/utils/redirect'
import SocialIcon from '../../components/SocialIcon.vue'

const route = useRoute()
const router = useRouter()
const { setPendingAuth, roleFromEmail } = useAuth()

const step = ref(1)

const userType = ref(null)
const items = ['Vendedor', 'Comprador']

const profileImage = ref(null)

const loginEmail = ref('')
const loginPassword = ref('')

const registerName = ref('')
const registerPhone = ref('')
const registerEmail = ref('')
const registerPassword = ref('')
const registerConfirm = ref('')
const registerMatricula = ref('')
const registerNif = ref('')

function getRedirect() {
  return safeRedirectPath(route.query.redirect)
}

function goToVerification(pending) {
  setPendingAuth(pending)

  const redirect = getRedirect()

  router.push({
    path: '/accessCode',
    query: redirect ? { redirect } : {}
  })
}

function submitLogin() {
  const email = loginEmail.value.trim()

  goToVerification({
    email,
    role: roleFromEmail(email),
    redirect: getRedirect()
  })
}

function submitRegister() {
  goToVerification({
    name: registerName.value.trim(),
    email: registerEmail.value.trim(),
    role: userType.value === 'Vendedor' ? 'vendedor' : 'comprador',
    redirect: getRedirect()
  })
}
</script>

<style>
.login {
  max-width: 1200px;
}

.login-card {
  border-radius: 16px;
  overflow: hidden;
}

.login-side {
  padding-bottom: 16px;
}

.btn{
  border: 1px solid black;
  border-radius: 50px;
  height: 50px;
  margin-bottom: 5px;
  background-color: #2c3e50;
  color: white;

}

.field-row {
  flex-wrap: wrap;
}

.field-row > * {
  flex: 1 1 180px;
  min-width: 0;
}

.social-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  align-items: center;
  gap: 12px;
  margin: 0 16px 24px;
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
.sel .v-field {
  background: transparent;
  box-shadow: none;
  border: none;
}

.sel .v-field__outline {
  display: none;
}

.sel .v-field__input {
  padding: 0;
}

.sel .v-label {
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
  width: min(300px, 100%);
  aspect-ratio: 6 / 5;
  height: auto;
  background-color: #f3f4f6;
  border-radius: 20px;
  overflow: hidden;
  padding: 15px;
}

.logo-image {
  width: 100%;
  height: 100%;
}

@media (max-width: 600px) {
  .logo-container {
    padding: 24px 16px;
  }

  .logo-card {
    width: 160px;
    padding: 10px;
  }

  .login-side {
    padding-bottom: 10px;
  }
}




</style>