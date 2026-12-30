
<template>
  <v-app>
    <SideBar role="vendedor" />

    <v-main class="dashboard-main">
      <v-container fluid class="dashboard-container">

        <!-- CABEÇALHO -->
        <div class="page-header">
          <div>
            <h1>Definições</h1>
            <p>Gere as informações da tua conta e as preferências da loja.</p>
          </div>

          <v-btn
            color="#c07d33"
            prepend-icon="mdi-content-save-outline"
            rounded="lg"
            class="action-btn"
            @click="saveSettings"
          >
            Guardar alterações
          </v-btn>
        </div>

        <v-row>
          <!-- MENU LATERAL -->
          <v-col cols="12" md="3">
            <v-card class="settings-menu" elevation="0">
              <div class="menu-header">
                <v-icon color="#c07d33" size="22">
                  mdi-cog-outline
                </v-icon>
                <strong>Configurações</strong>
              </div>

              <v-list nav class="settings-list">
                <v-list-item
                  v-for="item in menuItems"
                  :key="item.value"
                  :active="activeSection === item.value"
                  :prepend-icon="item.icon"
                  :title="item.title"
                  rounded="lg"
                  color="#c07d33"
                  @click="activeSection = item.value"
                />
              </v-list>
            </v-card>
          </v-col>

          <!-- CONTEÚDO -->
          <v-col cols="12" md="9">
            <v-card class="settings-content" elevation="0">

              <!-- PERFIL -->
              <div v-if="activeSection === 'profile'">
                <div class="section-heading">
                  <h2>Informações do perfil</h2>
                  <p>Actualiza os teus dados pessoais.</p>
                </div>

                <div class="profile-photo-section">
                  <v-avatar size="90" color="orange-lighten-4">
                    <v-img
                      v-if="profile.photoPreview"
                      :src="profile.photoPreview"
                      cover
                    />
                    <v-icon v-else size="45" color="#c07d33">
                      mdi-account
                    </v-icon>
                  </v-avatar>

                  <div>
                    <strong>Fotografia de perfil</strong>
                    <p>Escolhe uma imagem para a tua conta.</p>

                    <v-file-input
                      v-model="profile.photo"
                      accept="image/*"
                      label="Alterar fotografia"
                      prepend-icon="mdi-camera"
                      variant="outlined"
                      density="compact"
                      hide-details
                      class="photo-input"
                    />
                  </div>
                </div>

                <v-divider class="my-6" />

                <v-form ref="profileFormRef">
                  <v-row>
                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="profile.firstName"
                        label="Nome"
                        prepend-inner-icon="mdi-account-outline"
                        variant="outlined"
                        :rules="requiredRules"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="profile.lastName"
                        label="Apelido"
                        prepend-inner-icon="mdi-account-outline"
                        variant="outlined"
                        :rules="requiredRules"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="profile.email"
                        label="Email"
                        prepend-inner-icon="mdi-email-outline"
                        variant="outlined"
                        :rules="emailRules"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="profile.phone"
                        label="Telefone"
                        prepend-inner-icon="mdi-phone-outline"
                        variant="outlined"
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-textarea
                        v-model="profile.bio"
                        label="Sobre mim"
                        rows="3"
                        variant="outlined"
                        counter="250"
                        maxlength="250"
                      />
                    </v-col>
                  </v-row>
                </v-form>
              </div>

              <!-- LOJA -->
              <div v-if="activeSection === 'store'">
                <div class="section-heading">
                  <h2>Informações da loja</h2>
                  <p>Personaliza os dados públicos da tua loja.</p>
                </div>

                <v-form ref="storeFormRef">
                  <v-row>
                    <v-col cols="12">
                      <v-text-field
                        v-model="store.name"
                        label="Nome da loja"
                        prepend-inner-icon="mdi-store-outline"
                        variant="outlined"
                        :rules="requiredRules"
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-textarea
                        v-model="store.description"
                        label="Descrição da loja"
                        rows="4"
                        variant="outlined"
                        counter="500"
                        maxlength="500"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="store.email"
                        label="Email comercial"
                        prepend-inner-icon="mdi-email-outline"
                        variant="outlined"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="store.phone"
                        label="Telefone comercial"
                        prepend-inner-icon="mdi-phone-outline"
                        variant="outlined"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="store.location"
                        label="Localização"
                        prepend-inner-icon="mdi-map-marker-outline"
                        variant="outlined"
                      />
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="store.address"
                        label="Endereço"
                        prepend-inner-icon="mdi-home-outline"
                        variant="outlined"
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-text-field
                        v-model="store.website"
                        label="Website"
                        prepend-inner-icon="mdi-web"
                        variant="outlined"
                        placeholder="https://..."
                      />
                    </v-col>
                  </v-row>
                </v-form>
              </div>

              <!-- SEGURANÇA -->
              <div v-if="activeSection === 'security'">
                <div class="section-heading">
                  <h2>Segurança da conta</h2>
                  <p>Protege a tua conta e gere as credenciais de acesso.</p>
                </div>

                <v-card class="security-card" elevation="0">
                  <div class="setting-row">
                    <div>
                      <strong>Palavra-passe</strong>
                      <p>Actualiza regularmente a tua palavra-passe.</p>
                    </div>

                    <v-btn
                      variant="outlined"
                      color="#c07d33"
                      rounded="lg"
                      @click="passwordDialog = true"
                    >
                      Alterar
                    </v-btn>
                  </div>
                </v-card>

                <v-card class="security-card mt-4" elevation="0">
                  <div class="setting-row">
                    <div>
                      <strong>Verificação em duas etapas</strong>
                      <p>Adiciona uma camada extra de segurança.</p>
                    </div>

                    <v-switch
                      v-model="security.twoFactor"
                      color="#c07d33"
                      hide-details
                      inset
                    />
                  </div>
                </v-card>

                <div class="section-heading mt-8">
                  <h2>Sessões</h2>
                  <p>Informações demonstrativas sobre os acessos à conta.</p>
                </div>

                <v-card class="session-card" elevation="0">
                  <div class="session-info">
                    <v-icon color="#2e7d32" size="28">
                      mdi-laptop
                    </v-icon>
                    <div>
                      <strong>Windows - Navegador Web</strong>
                      <p>Dispositivo actual · Sessão activa</p>
                    </div>
                  </div>
                  <v-chip color="success" size="small">Actual</v-chip>
                </v-card>
              </div>

              <!-- NOTIFICAÇÕES -->
              <div v-if="activeSection === 'notifications'">
                <div class="section-heading">
                  <h2>Notificações</h2>
                  <p>Escolhe os avisos que pretendes receber.</p>
                </div>

                <div class="notification-group">
                  <h3>Vendas e pedidos</h3>

                  <div class="setting-row">
                    <div>
                      <strong>Novos pedidos</strong>
                      <p>Receber avisos quando um cliente realizar um pedido.</p>
                    </div>
                    <v-switch
                      v-model="notifications.newOrders"
                      color="#c07d33"
                      hide-details
                    />
                  </div>

                  <v-divider />

                  <div class="setting-row">
                    <div>
                      <strong>Actualização de vendas</strong>
                      <p>Receber avisos sobre o estado das vendas.</p>
                    </div>
                    <v-switch
                      v-model="notifications.salesUpdates"
                      color="#c07d33"
                      hide-details
                    />
                  </div>
                </div>

                <div class="notification-group">
                  <h3>Leilões</h3>

                  <div class="setting-row">
                    <div>
                      <strong>Novas propostas</strong>
                      <p>Ser avisado quando receberes um novo lance.</p>
                    </div>
                    <v-switch
                      v-model="notifications.newBids"
                      color="#c07d33"
                      hide-details
                    />
                  </div>

                  <v-divider />

                  <div class="setting-row">
                    <div>
                      <strong>Fim de leilão</strong>
                      <p>Receber avisos quando um leilão terminar.</p>
                    </div>
                    <v-switch
                      v-model="notifications.auctionEnd"
                      color="#c07d33"
                      hide-details
                    />
                  </div>
                </div>

                <div class="notification-group">
                  <h3>Comunicação</h3>

                  <div class="setting-row">
                    <div>
                      <strong>Notificações por email</strong>
                      <p>Receber notificações na tua caixa de correio.</p>
                    </div>
                    <v-switch
                      v-model="notifications.email"
                      color="#c07d33"
                      hide-details
                    />
                  </div>

                  <v-divider />

                  <div class="setting-row">
                    <div>
                      <strong>Notificações no sistema</strong>
                      <p>Receber notificações dentro da plataforma.</p>
                    </div>
                    <v-switch
                      v-model="notifications.system"
                      color="#c07d33"
                      hide-details
                    />
                  </div>
                </div>
              </div>

              <!-- PREFERÊNCIAS -->
              <div v-if="activeSection === 'preferences'">
                <div class="section-heading">
                  <h2>Preferências</h2>
                  <p>Personaliza a experiência de utilização.</p>
                </div>

                <v-row>
                  <v-col cols="12" sm="6">
                    <v-select
                      v-model="preferences.language"
                      :items="languages"
                      label="Idioma"
                      prepend-inner-icon="mdi-translate"
                      variant="outlined"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-select
                      v-model="preferences.currency"
                      :items="currencies"
                      label="Moeda"
                      prepend-inner-icon="mdi-currency-usd"
                      variant="outlined"
                    />
                  </v-col>
                </v-row>

                <div class="notification-group">
                  <h3>Aparência</h3>

                  <div class="setting-row">
                    <div>
                      <strong>Modo escuro</strong>
                      <p>Utilizar uma interface com cores escuras.</p>
                    </div>

                    <v-switch
                      v-model="preferences.darkMode"
                      color="#c07d33"
                      hide-details
                    />
                  </div>
                </div>

                <div class="notification-group">
                  <h3>Privacidade</h3>

                  <div class="setting-row">
                    <div>
                      <strong>Perfil público</strong>
                      <p>Permitir que os clientes visualizem o perfil da loja.</p>
                    </div>

                    <v-switch
                      v-model="preferences.publicProfile"
                      color="#c07d33"
                      hide-details
                    />
                  </div>
                </div>
              </div>

              <!-- RODAPÉ -->
              <v-divider class="my-6" />

              <div class="bottom-actions">
                <span>Não te esqueças de guardar as alterações.</span>

                <v-btn
                  color="#c07d33"
                  prepend-icon="mdi-content-save-outline"
                  rounded="lg"
                  class="action-btn"
                  @click="saveSettings"
                >
                  Guardar alterações
                </v-btn>
              </div>

            </v-card>
          </v-col>
        </v-row>

        <!-- MODAL ALTERAR PALAVRA-PASSE -->
        <v-dialog
          v-model="passwordDialog"
          max-width="500"
          scrollable
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="xl">
            <v-card-title class="dialog-title">
              Alterar palavra-passe
            </v-card-title>

            <v-card-text>
              <v-form ref="passwordFormRef">
                <v-text-field
                  v-model="passwordForm.current"
                  label="Palavra-passe actual"
                  :type="showCurrentPassword ? 'text' : 'password'"
                  :append-inner-icon="showCurrentPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showCurrentPassword = !showCurrentPassword"
                  variant="outlined"
                  :rules="requiredRules"
                />

                <v-text-field
                  v-model="passwordForm.newPassword"
                  label="Nova palavra-passe"
                  :type="showNewPassword ? 'text' : 'password'"
                  :append-inner-icon="showNewPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showNewPassword = !showNewPassword"
                  variant="outlined"
                  :rules="passwordRules"
                />

                <v-text-field
                  v-model="passwordForm.confirm"
                  label="Confirmar nova palavra-passe"
                  type="password"
                  variant="outlined"
                  :rules="confirmPasswordRules"
                />
              </v-form>
            </v-card-text>

            <v-card-actions class="dialog-actions">
              <v-spacer />
              <v-btn variant="text" @click="closePasswordDialog">
                Cancelar
              </v-btn>
              <v-btn color="#c07d33" @click="changePassword">
                Actualizar
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- NOTIFICAÇÃO -->
        <v-snackbar
          v-model="snackbar.show"
          :color="snackbar.color"
          location="top right"
          timeout="3000"
        >
          {{ snackbar.message }}
        </v-snackbar>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import SideBar from '~~/components/menu/SideBar.vue'

// MENU
const activeSection = ref('profile')

const menuItems = [
  {
    title: 'Perfil',
    value: 'profile',
    icon: 'mdi-account-outline'
  },
  {
    title: 'Dados da loja',
    value: 'store',
    icon: 'mdi-store-outline'
  },
  {
    title: 'Segurança',
    value: 'security',
    icon: 'mdi-shield-lock-outline'
  },
  {
    title: 'Notificações',
    value: 'notifications',
    icon: 'mdi-bell-outline'
  },
  {
    title: 'Preferências',
    value: 'preferences',
    icon: 'mdi-tune-variant'
  }
]

// PERFIL
const profile = ref({
  firstName: 'Jandira',
  lastName: 'Mendonça',
  email: 'vendedor@email.com',
  phone: '+244 923 000 111',
  bio: 'Vendedor de equipamentos electrónicos.',
  photo: null,
  photoPreview: null
})

// LOJA
const store = ref({
  name: 'PambalaTech Store',
  description: 'Loja especializada na venda de equipamentos electrónicos de segunda mão.',
  email: 'loja@email.com',
  phone: '+244 923 000 111',
  location: 'Lubango, Huíla',
  address: '',
  website: ''
})

// SEGURANÇA
const security = ref({
  twoFactor: false
})

// NOTIFICAÇÕES
const notifications = ref({
  newOrders: true,
  salesUpdates: true,
  newBids: true,
  auctionEnd: true,
  email: true,
  system: true
})

// PREFERÊNCIAS
const preferences = ref({
  language: 'Português',
  currency: 'AOA - Kwanza',
  darkMode: false,
  publicProfile: true
})

const languages = [
  'Português',
  'English',
  'Français'
]

const currencies = [
  'AOA - Kwanza',
  'USD - Dólar',
  'EUR - Euro'
]

// REGRAS
const requiredRules = [
  value => !!value || 'Este campo é obrigatório.'
]

const emailRules = [
  value => !!value || 'O email é obrigatório.',
  value => /.+@.+\..+/.test(value) || 'Email inválido.'
]

const passwordRules = [
  value => !!value || 'A palavra-passe é obrigatória.',
  value => value.length >= 8 || 'Utiliza pelo menos 8 caracteres.'
]

const confirmPasswordRules = [
  value => !!value || 'Confirma a palavra-passe.',
  value => value === passwordForm.value.newPassword ||
    'As palavras-passe não coincidem.'
]

// REFERÊNCIAS DOS FORMULÁRIOS
const profileFormRef = ref(null)
const storeFormRef = ref(null)
const passwordFormRef = ref(null)

// PALAVRA-PASSE
const passwordDialog = ref(false)
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)

const passwordForm = ref({
  current: '',
  newPassword: '',
  confirm: ''
})

// NOTIFICAÇÃO
const snackbar = ref({
  show: false,
  message: '',
  color: 'success'
})

// PREVIEW DA FOTOGRAFIA
let previousPhotoUrl = null

watch(() => profile.value.photo, (newPhoto) => {
  if (previousPhotoUrl) {
    URL.revokeObjectURL(previousPhotoUrl)
    previousPhotoUrl = null
  }

  profile.value.photoPreview = null

  const file = Array.isArray(newPhoto) ? newPhoto[0] : newPhoto

  if (file instanceof File) {
    previousPhotoUrl = URL.createObjectURL(file)
    profile.value.photoPreview = previousPhotoUrl
  }
})

onBeforeUnmount(() => {
  if (previousPhotoUrl) {
    URL.revokeObjectURL(previousPhotoUrl)
  }
})

// MENSAGENS
function showMessage(message, color = 'success') {
  snackbar.value = {
    show: true,
    message,
    color
  }
}

// GUARDAR DEFINIÇÕES
async function saveSettings() {
  if (activeSection.value === 'profile') {
    const { valid } = await profileFormRef.value.validate()
    if (!valid) return
  }

  if (activeSection.value === 'store') {
    const { valid } = await storeFormRef.value.validate()
    if (!valid) return
  }

  // Demonstração: os dados permanecem apenas em memória.
  showMessage('Alterações guardadas com sucesso.')
}

// ALTERAR PALAVRA-PASSE
async function changePassword() {
  const { valid } = await passwordFormRef.value.validate()

  if (!valid) return

  if (passwordForm.value.current === passwordForm.value.newPassword) {
    showMessage(
      'A nova palavra-passe deve ser diferente da actual.',
      'error'
    )
    return
  }

  // Demonstração: não existe autenticação ligada ao backend.
  showMessage('Pedido de alteração simulado com sucesso.')

  closePasswordDialog()
}

function closePasswordDialog() {
  passwordDialog.value = false

  passwordForm.value = {
    current: '',
    newPassword: '',
    confirm: ''
  }
}
</script>

<style scoped>
.dashboard-main {
  background: #f3f4f6;
  min-height: 100vh;
}

.dashboard-container {
  padding: 28px;
  max-width: 100%;
  overflow-x: hidden;
}

/* CABEÇALHO */
.page-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 25px;
}

.page-header h1 {
  color: #2c3e50;
  font-size: 25px;
  font-weight: 700;
}

.page-header p {
  color: #777;
  font-size: 14px;
  margin-top: 5px;
}

/* MENU */
.settings-menu {
  border-radius: 14px;
  padding: 15px;
  border: 1px solid #eeeeee;
}

.menu-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px 18px;
  color: #2c3e50;
  font-size: 15px;
}

.settings-list {
  padding: 0;
}

.settings-list :deep(.v-list-item) {
  margin-bottom: 5px;
  min-height: 48px;
  font-size: 13px;
}

/* CONTEÚDO */
.settings-content {
  border-radius: 14px;
  padding: 28px;
  border: 1px solid #eeeeee;
  min-height: 580px;
}

.section-heading {
  margin-bottom: 25px;
}

.section-heading h2 {
  color: #2c3e50;
  font-size: 19px;
  font-weight: 700;
}

.section-heading p {
  color: #888;
  font-size: 13px;
  margin-top: 6px;
}

/* FOTOGRAFIA */
.profile-photo-section {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
}

.profile-photo-section > div {
  flex: 1 1 200px;
  min-width: 0;
}

.profile-photo-section strong {
  color: #2c3e50;
  font-size: 14px;
}

.profile-photo-section p {
  color: #888;
  font-size: 12px;
  margin: 5px 0 10px;
}

.photo-input {
  max-width: 260px;
}

/* SEGURANÇA E NOTIFICAÇÕES */
.security-card,
.notification-group {
  border: 1px solid #eeeeee;
  border-radius: 12px;
  padding: 18px;
}

.notification-group {
  margin-bottom: 20px;
}

.notification-group h3 {
  color: #2c3e50;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 12px;
}

.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
}

.setting-row > div:first-child {
  flex: 1 1 auto;
  min-width: 0;
}

.setting-row :deep(.v-switch) {
  flex-shrink: 0;
}

.setting-row strong {
  color: #2c3e50;
  font-size: 14px;
}

.setting-row p {
  color: #888;
  font-size: 12px;
  margin-top: 5px;
}

/* SESSÕES */
.session-card {
  padding: 18px;
  border: 1px solid #eeeeee;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.session-info {
  display: flex;
  align-items: center;
  gap: 14px;
}

.session-info strong {
  color: #2c3e50;
  font-size: 13px;
}

.session-info p {
  color: #888;
  font-size: 12px;
  margin-top: 5px;
}

/* RODAPÉ */
.bottom-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.bottom-actions span {
  color: #999;
  font-size: 12px;
}

.dialog-title {
  color: #2c3e50;
  font-size: 19px;
  font-weight: 700;
  padding: 22px 24px;
}

.dialog-actions {
  padding: 15px 24px 20px;
  flex-wrap: wrap;
  gap: 8px;
}

/* RESPONSIVIDADE */
@media (max-width: 768px) {
  .dashboard-container {
    padding: 16px;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .action-btn {
    width: 100%;
  }

  .settings-menu {
    padding: 10px;
  }

  .menu-header {
    padding: 6px 8px 10px;
  }

  .settings-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
  }

  .settings-list :deep(.v-list-item) {
    margin-bottom: 0;
    min-height: 44px;
    font-size: 12px;
  }

  .settings-content {
    padding: 18px;
    min-height: auto;
  }

  .bottom-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .profile-photo-section {
    align-items: flex-start;
  }

  .photo-input {
    max-width: 100%;
  }
}

@media (max-width: 480px) {
  .dashboard-container {
    padding: 12px;
  }

  .settings-content {
    padding: 14px;
  }

  .profile-photo-section {
    flex-direction: column;
  }

  .security-card,
  .notification-group,
  .session-card {
    padding: 14px;
  }

  .setting-row {
    gap: 10px;
  }

  .page-header h1 {
    font-size: 21px;
  }

  .dialog-title {
    padding: 18px 16px;
    font-size: 17px;
  }

  .dialog-actions {
    padding: 12px 16px 16px;
  }
}
</style>
