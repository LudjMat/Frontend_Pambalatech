<template>
  <v-container class="code-container d-flex align-center justify-center pa-4">
    <v-card class="code-card pa-4 pa-sm-6 rounded-xl elevation-6">
      <v-icon icon="mdi-lock" size="42" color="#c07d33"></v-icon>
      <v-card-title class="text-center text-[#f3f4f6] code-title">
        Código de verificação
      </v-card-title>
      <v-card-subtitle class="text-[#f3faf5] text-center">Insira o código de verificação para acessar a sua conta</v-card-subtitle>
      <div class="code-inputs d-flex justify-center ga-2 mt-4">
        <v-text-field v-for="(digit, index) in 6" :key="index" :ref="el => inputs[index] = el" maxlength="1" :model-value="
        status === 'accepted' ? 'ACEITE'[index] :
        status === 'denied' ? 'NEGADO'[index] :
        code[index]
        " type="text" inputmode="numeric" variant="plain" hide-details  class="code-number" 
        :class="{
          'code-accepted': status === 'accepted',
          'code-denied': status === 'denied'
        }" :disabled="status !== null" 
        @update:model-value="value => handleInput(index, value)" />
      </div>
  
      <div class="d-flex justify-center ga-2">
        <v-btn class="btn mt-4 rounded-pill" elevation="10" @click="validateCode">Validar</v-btn>
      </div>
      <v-card-subtitle class="text-[#f3faf5] mt-4 text-center resend-row">Não recebeu o código?<v-btn class="btn2 rounded-pill ml-2" size="small" elevation="10" @click="resendCode">Reenviar código</v-btn></v-card-subtitle>
      

    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { safeRedirectPath } from '~/utils/redirect'

const route = useRoute()
const router = useRouter()
const { login, pending, homeByRole } = useAuth()

// Código de exemplo: substitui pela validação da API
const correctCode = '123456'

const code = ref(['', '', '', '', '', ''])
const inputs = ref([])
const status = ref(null)

let redirectTimer = null

const handleInput = (index, value) => {
  code.value[index] = String(value || '')
    .replace(/\D/g, '')
    .slice(-1)

  if (code.value[index] && index < 5) {
    inputs.value[index + 1]?.focus()
  }

  if (code.value.every(digit => digit !== '')) {
    validateCode()
  }
}

// Validação do código
const validateCode = () => {
  const enteredCode = code.value.join('')

  if (enteredCode.length !== 6) {
    return
  }

  if (enteredCode !== correctCode) {
    status.value = 'denied'
    return
  }

  status.value = 'accepted'

  const pendingAuth = pending.value || {}

  login({
    name: pendingAuth.name,
    email: pendingAuth.email,
    role: pendingAuth.role
  })

  const redirect = safeRedirectPath(route.query.redirect)

  redirectTimer = setTimeout(() => {
    router.push(redirect || homeByRole.value)
  }, 700)
}

// Reenviar código / reiniciar campos
const resendCode = () => {
  if (redirectTimer) {
    clearTimeout(redirectTimer)
    redirectTimer = null
  }

  code.value = ['', '', '', '', '', '']
  status.value = null

  inputs.value[0]?.focus()
}

onBeforeUnmount(() => {
  if (redirectTimer) clearTimeout(redirectTimer)
})
</script>

<style scoped>
.code-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.code-card {
  width: 100%;
  max-width: 520px;
  min-height: 350px;
  background-color: #2c3e50;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.code-inputs {
  width: 100%;
  max-width: 340px;
}

.code-inputs .v-text-field {
  width: 44px;
  max-width: 44px;
  height: 50px;
  flex: 1 1 0;
  min-width: 0;
}

.code-title {
  white-space: normal;
  font-size: clamp(18px, 5vw, 22px);
}

.resend-row {
  white-space: normal;
  line-height: 1.8;
}

@media (max-width: 480px) {
  .code-inputs {
    gap: 4px !important;
  }

  .code-inputs .v-text-field {
    max-width: 40px;
  }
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
.code-accepted :deep(.v-field) {
  border-color: #10b981;
  background-color: transparent;
}
.code-accepted :deep(input) {
  color: #10b981 !important;
}
.code-denied :deep(input) {
  color: #ef4444 !important;
}

.code-denied :deep(.v-field) {
  border-color: #ef4444;
  background-color:transparent;
}
.btn{
  text-transform: capitalize;
  background-color: #059669;
  color: #f3f4f6;
  font-size: 16px;
  font-weight: bold;
}
.btn2{
  text-transform: capitalize; 
  font-size: 12px; 
  background-color: #059669; 
  color: #f3f4f6; 
  font-weight: bold;}
</style>