
<template>
  <v-footer class="footer-wrapper pa-3">
    <v-card class="footer-card w-100" flat rounded="lg">
      <v-container fluid class="px-6 px-md-10 py-8">
        <v-row align="start" justify="space-between">

          <!-- Logótipo e descrição -->
          <v-col cols="12" sm="6" md="3" class="footer-brand">
            <v-img
              src="/img/logo_pambalatech_fundo_branco.png"
              width="65"
              height="65"
              alt="PambalaTech"
              class="footer-logo mb-3"
            />

            <p class="footer-description">
              Compre aqui os seus eletrónicos.
            </p>
          </v-col>

          <!-- Categorias -->
          <v-col cols="12" sm="6" md="2">
            <h3 class="footer-title">Categorias</h3>

            <v-list class="footer-list" bg-color="transparent" density="compact">
              <v-list-item
                v-for="category in categories"
                :key="category"
                :title="category"
                class="px-0"
              />
            </v-list>
          </v-col>

          <!-- Redes sociais -->
          <v-col cols="12" sm="6" md="2">
            <h3 class="footer-title">Redes Sociais</h3>

            <div class="d-flex flex-wrap ga-2 mt-3">
              <v-btn
                v-for="social in socials"
                :key="social.name"
                icon
                variant="text"
                size="small"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="social.name"
              >
                <SocialIcon :name="social.name.toLowerCase()" :size="22" />
              </v-btn>
            </div>
          </v-col>

          <!-- Newsletter -->
          <v-col cols="12" sm="6" md="3">
            <h3 class="footer-title">Newsletter</h3>

            <p class="footer-description my-4">
              Subscreva para receber as novidades.
            </p>

            <v-text-field
              v-model="email"
              placeholder="O seu email"
              type="email"
              density="comfortable"
              variant="outlined"
              rounded="pill"
              append-inner-icon="mdi-send"
              hide-details
              @click:append-inner="subscribe"
              @keyup.enter="subscribe"
            />
          </v-col>

        </v-row>
      </v-container>
    </v-card>
  </v-footer>
</template>

<script setup>
import { ref } from 'vue'
import SocialIcon from './SocialIcon.vue'

const email = ref('')

const categories = [
  'Computadores',
  'Telemóveis',
  'Smartwatches',
  'Jogos',
  'Smart Home'
]

const socials = [
  {
    name: 'Google',
    url: 'https://google.com'
  },
  {
    name: 'Facebook',
    url: 'https://facebook.com'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com'
  },
  {
    name: 'WhatsApp',
    url: 'https://whatsapp.com'
  }
]

function subscribe() {
  if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    return
  }

  console.log('Email para subscrição:', email.value)
}
</script>

<style scoped>
.footer-wrapper {
  background-color: #2c3e50;
  width: 100%;
}

.footer-card {
  background-color: #ffffff;
  min-height: 280px;
}

.footer-title {
  color: #c07d33;
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 12px;
}

.footer-description {
  color: #333333;
  font-size: 14px;
}

.footer-list {
  color: #333333;
}

.footer-list :deep(.v-list-item) {
  min-height: 38px;
}

.footer-list :deep(.v-list-item-title) {
  font-size: 14px;
}

@media (max-width: 600px) {
  .footer-card {
    min-height: auto;
  }

  .footer-brand {
    text-align: center;
  }

  .footer-brand :deep(.v-img) {
    margin-left: auto;
    margin-right: auto;
  }
}

.footer-logo :deep(.v-img__img) {
  object-fit: contain;
}
</style>
