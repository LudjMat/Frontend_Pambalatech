
<template>
  <v-app>
    <!-- Menu lateral -->
    <SideBar role="vendedor" />

    <v-main class="dashboard-main">
      <v-container fluid class="dashboard-container">

        <!-- Cabeçalho -->
        <v-row align="center" class="mb-4">
          <v-col cols="12" sm="7">
            <h1 class="text-h5 font-weight-bold">
              Gestão de Produtos
            </h1>

            <p class="text-grey-darken-1">
              Gere e acompanha os produtos da sua loja.
            </p>
          </v-col>

          <v-col cols="12" sm="5" class="text-sm-end">
            <v-btn
              color="#059669" rounded class="text-capitalize action-btn"
              prepend-icon="mdi-plus"
              @click="openCreateDialog"
            >
              Adicionar produto
            </v-btn>
          </v-col>
        </v-row>

        <!-- Cartões de resumo -->
        <v-row class="mb-4">
          <v-col
            v-for="card in summaryCards"
            :key="card.title"
            cols="12"
            sm="6"
            lg="3"
          >
            <v-card
              color="#2c3e50"
              elevation="5"
              rounded="lg"
              class="stat-card"
            >
              <v-card-text>
                <div class="d-flex justify-space-between align-center">
                  <div>
                    <p class="text-grey-lighten-1 mb-2">
                      {{ card.title }}
                    </p>

                    <h2 class="text-h4 text-white font-weight-bold">
                      {{ card.value }}
                    </h2>
                  </div>

                  <v-icon :color="card.color" size="40">
                    {{ card.icon }}
                  </v-icon>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Lista de produtos -->
        <v-card
          color="#2c3e50"
          rounded="lg"
          elevation="5"
          class="products-card"
        >
          <v-card-title class="text-white d-flex flex-wrap align-center ga-3 pa-4">
            <span>Lista de produtos</span>

            <v-spacer />

            <v-chip color="#c07d33" variant="flat">
              {{ filteredProducts.length }} produtos
            </v-chip>
          </v-card-title>

          <v-divider color="grey-darken-1" />

          <!-- Pesquisa e filtros -->
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="search"
                  label="Pesquisar produto"
                  placeholder="Nome do produto..."
                  prepend-inner-icon="mdi-magnify"
                  variant="plain"
                  density="comfortable"
                  hide-details
                  clearable
                  bg-color="white"
                  rounded
                  class="custom-input"
                />
              </v-col>

              <v-col cols="12" md="3">
                <v-select
                  v-model="selectedCategory"
                  :items="categories"
                  label="Categoria"
                  variant="plain"
                  density="comfortable"
                  hide-details
                  bg-color="white"
                  rounded="lg"
                  class="custom-input"
                />
              </v-col>

              <v-col cols="12" md="3">
                <v-select
                  v-model="selectedStatus"
                  :items="statuses"
                  label="Estado"
                  variant="plain"
                  density="comfortable"
                  hide-details
                  bg-color="white"
                  rounded="lg"
                  class="custom-input"
                />
              </v-col>
            </v-row>
          </v-card-text>

          <!-- Tabela -->
          <v-card-text class="pt-0">
            <div class="table-wrapper">
              <v-data-table
                :headers="headers"
                :items="filteredProducts"
                :items-per-page="5"
                class="product-table"
                density="comfortable"
                no-data-text="Nenhum produto encontrado."
              >
                <template #item.price="{ item }">
                  {{ formatPrice(item.price) }}
                </template>

                <template #item.status="{ item }">
                  <v-chip
                    :color="getStatusColor(item.status)"
                    size="small"
                    variant="flat"
                  >
                    {{ item.status }}
                  </v-chip>
                </template>

                <template #item.quantity="{ item }">
                  <span
                    :class="item.quantity === 0 ? 'text-red' : 'text-success'"
                  >
                    {{ item.quantity }}
                  </span>
                </template>

                <template #item.actions="{ item }">
                  <div class="d-flex ga-1">
                    <v-btn
                      icon="mdi-pencil"
                      size="small"
                      variant="text"
                      color="blue"
                      @click="editProduct(item)"
                    />

                    <v-btn
                      icon="mdi-delete"
                      size="small"
                      variant="text"
                      color="red"
                      @click="deleteProduct(item.id)"
                    />
                  </div>
                </template>
              </v-data-table>
            </div>
          </v-card-text>
        </v-card>

        <!-- Formulário de produto -->
        <v-dialog
          v-model="dialog"
          max-width="650"
          persistent
          scrollable
          :fullscreen="xs"
        >
          <v-card rounded="lg">
            <v-card-title class="bg-grey-lighten-4 py-4" >
              {{ editingProduct ? 'Editar produto' : 'Adicionar produto' }}
            </v-card-title>

            <v-card-text class="pt-5">
              <v-form ref="productForm">
                <v-row>
                  <v-col cols="12">
                    <v-text-field
                      v-model="form.name"
                      label="Nome do produto"
                      variant="plain"
                      :rules="[rules.required]" />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-select
                      v-model="form.category"
                      :items="categories.filter(c => c !== 'Todas')"
                      label="Categoria"
                      variant="plain"
                      :rules="[rules.required]"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-select
                      v-model="form.tag"
                      :items="tags"
                      label="Tag"
                      variant="plain"
                      :rules="[rules.required]"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="form.price"
                      label="Preço (Kz)"
                      type="number"
                      min="0"
                      variant="plain"
                      :rules="[rules.required, rules.positive]"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="form.quantity"
                      label="Quantidade em stock"
                      type="number"
                      min="0"
                      variant="plain"
                      :rules="[rules.required, rules.quantity]"
                    />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-file-input
                    v-model="form.image"
                    label="Imagem do produto"
                    accept="image/*"
                    prepend-icon="mdi-camera"
                    prepend-inner-icon="mdi-image"
                    variant="plain"
                    density="comfortable"
                    bg-color="grey-lighten-4"
                    rounded="lg"
                    class="custom-input"
                    show-size
                    clearable
                    :rules="[rules.required]"
                  />
                </v-col>

                  <v-col cols="12" v-if="imagePreview">
                    <p class="text-subtitle-2 mb-2">Pré-visualização da imagem</p>

                    <v-img
                      :src="imagePreview"
                      max-width="200"
                      height="150"
                      rounded="lg"
                      cover
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-textarea
                      v-model="form.description"
                      label="Descrição do produto"
                      rows="3"
                      variant="plain"
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>

            <v-card-actions class="pa-4 dialog-actions">
              <v-spacer />

              <v-btn variant="text" @click="closeDialog">
                Cancelar
              </v-btn>

              <v-btn color="#c07d33" @click="saveProduct">
                {{ editingProduct ? 'Actualizar' : 'Guardar produto' }}
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

      </v-container>
    </v-main>
  </v-app>
</template>


<script setup>
import { ref, computed, watch } from 'vue'
import SideBar from '~~/components/menu/SideBar.vue'
import { useDisplay } from 'vuetify'

const { xs } = useDisplay()

const route = useRoute()
const router = useRouter()

// Pesquisa e filtros
const search = ref('')
const selectedCategory = ref('Todas')
const selectedStatus = ref('Todos')

// Diálogo e formulário
const dialog = ref(false)
const editingProduct = ref(false)
const productForm = ref(null)


const emptyForm = () => ({
  id: null,
  name: '',
  category: '',
  tag: '',
  price: 0,
  quantity: 0,
  description: '',
  image: null
})


const form = ref(emptyForm())

// Opções
const categories = [
  'Todas',
  'Computadores',
  'Telemóveis',
  'Smartwatches',
  'Smart Home',
  'Video jogos'
]

const statuses = [
  'Todos',
  'Disponível',
  'Sem stock'
]

const tags = [
  'Novo',
  'Semi-novo',
  'Usado - Bom',
  'Usado - Razoável',
  'Usado - Danificado'
]

const imagePreview = ref(null)

watch(
  () => form.value.image,
  (newImage, oldImage) => {
    if (imagePreview.value) {
      URL.revokeObjectURL(imagePreview.value)
      imagePreview.value = null
    }

    const file = Array.isArray(newImage)
      ? newImage[0]
      : newImage

    if (file instanceof File) {
      imagePreview.value = URL.createObjectURL(file)
    }
  }
)

// Dados de demonstração
const products = ref([
  {
    id: 1,
    name: 'HP EliteBook 820 G4',
    category: 'Computadores',
    tag: 'Usado - Bom',
    price: 180000,
    quantity: 5,
    description: 'Computador portátil em bom estado.'
  },
  {
    id: 2,
    name: 'Samsung Galaxy A54',
    category: 'Telemóveis',
    tag: 'Usado - Excelente',
    price: 150000,
    quantity: 3,
    description: 'Telemóvel em excelente estado.'
  },
  {
    id: 3,
    name: 'Rato Logitech M185',
    category: 'Periféricos',
    tag: 'Novo',
    price: 12000,
    quantity: 0,
    description: 'Rato sem fios.'
  },
  {
    id: 4,
    name: 'Teclado USB',
    category: 'Acessórios',
    tag: 'Novo',
    price: 15000,
    quantity: 8,
    description: 'Teclado USB padrão.'
  }
])

// Cabeçalhos da tabela
const headers = [
  { title: 'Produto', key: 'name' },
  { title: 'Categoria', key: 'category' },
  { title: 'Tag', key: 'tag' },
  { title: 'Preço', key: 'price' },
  { title: 'Quantidade', key: 'quantity' },
  { title: 'Estado', key: 'status' },
  { title: 'Forma de pagamento', key: 'payment' },
  { title: 'Opção', key: 'option' },
  { title: 'Acções', key: 'actions', sortable: false }
]

// Estado calculado
const getProductStatus = (product) => {
  return product.quantity > 0 ? 'Disponível' : 'Sem stock'
}

const summaryCards = computed(() => [
  {
    title: 'Total de produtos',
    value: products.value.length,
    icon: 'mdi-package-variant',
    color: '#c07d33'
  },
  {
    title: 'Disponíveis',
    value: products.value.filter(p => p.quantity > 0).length,
    icon: 'mdi-check-circle',
    color: '#c07d33'
  },
  {
    title: 'Sem stock',
    value: products.value.filter(p => p.quantity === 0).length,
    icon: 'mdi-package-variant-closed',
    color: '#c07d33'
  },
  {
    title: 'Unidades em stock',
    value: products.value.reduce((total, p) => total + p.quantity, 0),
    icon: 'mdi-warehouse',
    color: '#c07d33'
  }
])

// Produtos filtrados
const filteredProducts = computed(() => {
  return products.value
    .map(product => ({
      ...product,
      status: getProductStatus(product)
    }))
    .filter(product => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes((search.value || '').toLowerCase())

      const matchesCategory =
        selectedCategory.value === 'Todas' ||
        product.category === selectedCategory.value

      const matchesStatus =
        selectedStatus.value === 'Todos' ||
        product.status === selectedStatus.value

      return matchesSearch && matchesCategory && matchesStatus
    })
})

// Validação
const rules = {
  required: value => !!value || 'Campo obrigatório.',
  positive: value => Number(value) > 0 || 'O preço deve ser superior a zero.',
  quantity: value => Number(value) >= 0 || 'O stock não pode ser negativo.'
}

// Formatação
const formatPrice = value => {
  return new Intl.NumberFormat('pt-AO').format(value) + ' Kz'
}

const getStatusColor = status => {
  return status === 'Disponível' ? 'success' : 'error'
}

// Abrir formulário
const openCreateDialog = () => {
  editingProduct.value = false
  form.value = emptyForm()
  dialog.value = true
}

watch(
  () => route.query.novo,
  value => {
    if (value === '1') {
      openCreateDialog()
    }
  },
  { immediate: true }
)

// Editar produto
const editProduct = product => {
  editingProduct.value = true
  form.value = { ...product }
  dialog.value = true
}

// Guardar produto
const saveProduct = async () => {
  const { valid } = await productForm.value.validate()

  if (!valid) return

  if (editingProduct.value) {
    const index = products.value.findIndex(
      product => product.id === form.value.id
    )

    if (index !== -1) {
      products.value[index] = { ...form.value }
    }
  } else {
    products.value.push({
      ...form.value,
      id: Date.now()
    })
  }

  closeDialog()
}

// Eliminar produto
const deleteProduct = id => {
  const confirmed = window.confirm(
    'Tens a certeza de que pretendes eliminar este produto?'
  )

  if (!confirmed) return

  products.value = products.value.filter(product => product.id !== id)
}

// Fechar formulário
const closeDialog = () => {
  dialog.value = false
  form.value = emptyForm()

  if (route.query.novo) {
    router.replace({ path: route.path })
  }
}
</script>

<style scoped>
.dashboard-main {
  background-color: #f3f4f6;
  min-height: 100vh;
}

.dashboard-container {
  padding: 24px;
  max-width: 100%;
  overflow-x: hidden;
}

.dialog-actions {
  flex-wrap: wrap;
  gap: 8px;
}

.stat-card {
  min-height: 115px;
}

.products-card {
  width: 100%;
}

.product-table {
  background-color: #f3f4f6;
  border-radius: 8px;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

:deep(.v-data-table__td),
:deep(.v-data-table__th) {
  white-space: nowrap;
}

.custom-input {
  width: 100%;
}

.custom-input :deep(.v-field) {
  border-radius: 12px;
  padding-left: 4px;
  padding-right: 4px;
}

.custom-input :deep(.v-field__input) {
  min-height: 48px;
  padding-top: 10px;
  padding-bottom: 10px;
}

.custom-input :deep(.v-field__outline) {
  display: none;
}

@media (max-width: 600px) {
  .dashboard-container {
    padding: 12px;
  }

  .stat-card {
    min-height: 100px;
  }

  .action-btn {
    width: 100%;
  }

  .dialog-actions .v-btn {
    flex: 1 1 auto;
  }

  .table-wrapper {
    -webkit-overflow-scrolling: touch;
  }
}

@media (min-width: 960px) {
  .dashboard-container {
    padding: 24px;
  }
}
</style>