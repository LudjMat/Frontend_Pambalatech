
<template>
  <v-card
    class="product-card"
    rounded="lg"
    elevation="0"
    border 
  >
    <!-- Imagem -->
    <div class="image-container">
      <v-img
        :src="product.image"
        :alt="product.name"
        height="210"
        cover
        class="product-image"
      >
        <template #placeholder>
          <div class="d-flex align-center justify-center fill-height">
            <v-progress-circular
              indeterminate
              color="#c07d33"
            />
          </div>
        </template>

        <template #error>
          <div class="image-error">
            <v-icon size="45" color="grey">mdi-image-off</v-icon>
            <span>Imagem indisponível</span>
          </div>
        </template>
      </v-img>

      <!-- Condição -->
      <v-chip
        class="condition-chip"
        size="small"
        :color="getConditionColor(product.condition)"
        variant="flat"
      >
        {{ product.condition || 'Usado' }}
      </v-chip>

      <!-- Favorito -->
      <v-btn
        icon
        size="small"
        variant="flat"
        color="white"
        class="favorite-button"
        @click="toggleFavorite"
      >
        <v-icon
          :color="isFavorite ? 'red' : 'grey-darken-2'"
        >
          {{ isFavorite ? 'mdi-heart' : 'mdi-heart-outline' }}
        </v-icon>
      </v-btn>
    </div>

    <!-- Informações -->
    <v-card-text class="product-info">
      <div class="text-caption category">
        {{ product.category }}
      </div>

      <h3 class="product-name">
        {{ product.name }}
      </h3>

      <div class="product-price">
        {{ formatPrice(product.price) }}
      </div>
    </v-card-text>

    <!-- Acções -->
    <v-card-actions class="product-actions">
      <v-btn
        variant="outlined"
        color="#2c3e50"
        rounded="lg"
        class="details-button"
        @click="showDetails"
      >
        Detalhes
      </v-btn>

      <v-btn
        color="#c07d33"
        rounded="lg"
        class="cart-button"
        @click="addToCart"
      >
        <v-icon start>mdi-cart-plus</v-icon>
        Comprar
      </v-btn>
    </v-card-actions>
  </v-card>

  <!-- Modal de detalhes -->
  <v-dialog v-model="detailsDialog" max-width="650">
    <v-card rounded="lg">
      <v-img
        :src="product.image"
        height="260"
        cover
      />

      <v-card-title class="text-wrap">
        {{ product.name }}
      </v-card-title>

      <v-card-text>
        <v-chip
          :color="getConditionColor(product.condition)"
          size="small"
          class="mb-3"
        >
          {{ product.condition }}
        </v-chip>

        <p class="text-medium-emphasis mb-2">
          Categoria: {{ product.category }}
        </p>

        <h3 class="product-price">
          {{ formatPrice(product.price) }}
        </h3>
      </v-card-text>

      <v-card-actions class="pa-4">
        <v-spacer />

        <v-btn
          variant="text"
          @click="detailsDialog = false"
        >
          Fechar
        </v-btn>

        <v-btn
          color="#c07d33"
          @click="addToCart"
        >
          <v-icon start>mdi-cart-plus</v-icon>
          Comprar
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <!-- Notificação -->
  <v-snackbar
    v-model="snackbar"
    color="#2c3e50"
    timeout="2500"
    location="bottom"
  >
    {{ notificationMessage }}
  </v-snackbar>
</template>

<script setup>
import { ref } from 'vue'

const route = useRoute()
const router = useRouter()
const { isAuthenticated } = useAuth()

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const detailsDialog = ref(false)
const isFavorite = ref(false)
const snackbar = ref(false)
const notificationMessage = ref('')

function formatPrice(price) {
  const value = Number(price)

  if (!Number.isFinite(value)) return price

  return `${value.toLocaleString('pt-PT')} Kz`
}

function getConditionColor(condition) {
  const colors = {
    Novo: 'success',
    Usado: 'warning',
    Recondicionado: 'info'
  }

  return colors[condition] || 'grey'
}

function toggleFavorite() {
  isFavorite.value = !isFavorite.value

  notificationMessage.value = isFavorite.value
    ? 'Produto adicionado aos favoritos.'
    : 'Produto removido dos favoritos.'

  snackbar.value = true
}

function showDetails() {
  detailsDialog.value = true
}

function addToCart() {
  if (!isAuthenticated.value) {
    detailsDialog.value = false

    router.push({
      path: '/Login',
      query: { redirect: route.fullPath }
    })

    return
  }

  notificationMessage.value = `${props.product.name} seleccionado.`

  snackbar.value = true
  detailsDialog.value = false

  // A integração com o carrinho será implementada posteriormente.
}
</script>

<style scoped>
.product-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: white;
  border-color: #e5e7eb !important;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(44, 62, 80, 0.12) !important;
}

.image-container {
  position: relative;
  overflow: hidden;
}

.product-image {
  transition: transform 0.4s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.condition-chip {
  position: absolute;
  top: 12px;
  left: 12px;
  font-weight: 600;
}

.favorite-button {
  position: absolute;
  top: 10px;
  right: 10px;
}

.image-error {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: grey;
}

.product-info {
  flex-grow: 1;
  padding: 16px;
}

.category {
  color: #c07d33;
  font-weight: 600;
  margin-bottom: 5px;
}

.product-name {
  color: #2c3e50;
  font-size: 17px;
  font-weight: 600;
  min-height: 48px;
}

.product-price {
  color: #c07d33;
  font-size: 20px;
  font-weight: 700;
  margin-top: 12px;
}

.product-actions {
  display: flex;
  gap: 8px;
  padding: 12px 16px 16px;
}

.details-button,
.cart-button {
  flex: 1;
  font-size: 12px;
  text-transform: none;
}

@media (max-width: 600px) {
  .product-name {
    min-height: auto;
  }

  .product-price {
    font-size: 18px;
  }
}

@media (max-width: 400px) {
  .product-actions {
    flex-direction: column;
  }

  .details-button,
  .cart-button {
    width: 100%;
  }
}
</style>
