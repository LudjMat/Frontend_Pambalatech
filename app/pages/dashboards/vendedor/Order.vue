
<template>
  <v-app>
    <SideBar role="vendedor" />

    <v-main class="dashboard-main">
      <v-container fluid class="dashboard-container">

        <!-- Cabeçalho -->
        <v-row align="center" class="mb-4">
          <v-col cols="12" md="7">
            <h1 class="text-h5 font-weight-bold">
              Gestão de Pedidos
            </h1>
            <p class="text-grey-darken-1">
              Consulta e acompanha os pedidos realizados pelos clientes.
            </p>
          </v-col>

          <v-col cols="12" md="5" class="text-md-end">
            <v-btn
              color="#c07d33"
              prepend-icon="mdi-plus"
              rounded="lg"
              class="action-btn"
              @click="openDialog"
            >
              Novo pedido
            </v-btn>
          </v-col>
        </v-row>

        <!-- Cartões estatísticos -->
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

        <!-- Tabela de pedidos -->
        <v-card
          color="#2c3e50"
          rounded="lg"
          elevation="5"
          class="products-card"
        >
          <v-card-title
            class="text-white d-flex flex-wrap align-center ga-3 pa-4"
          >
            <span>Lista de pedidos</span>
            <v-spacer />

            <v-chip color="#c07d33" variant="flat">
              {{ filteredOrders.length }} pedidos
            </v-chip>
          </v-card-title>

          <v-divider color="grey-darken-1" />

          <!-- Pesquisa e filtros -->
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col cols="12" md="7">
                <v-text-field
                  v-model="search"
                  label="Pesquisar pedido"
                  placeholder="Número, cliente ou produto..."
                  prepend-inner-icon="mdi-magnify"
                  variant="plain"
                  density="comfortable"
                  hide-details
                  clearable
                  bg-color="white"
                  rounded="lg"
                  class="custom-input"
                />
              </v-col>

              <v-col cols="12" md="5">
                <v-select
                  v-model="selectedStatus"
                  :items="statuses"
                  label="Filtrar por estado"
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

          <!-- Dados -->
          <v-card-text class="pt-0">
            <div class="table-wrapper">
              <v-data-table
                :headers="headers"
                :items="filteredOrders"
                :items-per-page="5"
                class="product-table"
                density="comfortable"
                no-data-text="Nenhum pedido encontrado."
              >
                <template #item.idPedido="{ item }">
                  <span class="font-weight-bold">
                    {{ item.idPedido }}
                  </span>
                </template>

                <template #item.cliente="{ item }">
                  <div class="d-flex align-center ga-2">
                    <v-avatar color="#c07d33" size="34">
                      <span class="text-white text-caption font-weight-bold">
                        {{ getInitials(item.cliente) }}
                      </span>
                    </v-avatar>
                    {{ item.cliente }}
                  </div>
                </template>

                <template #item.valorTotal="{ item }">
                  {{ formatPrice(item.valorTotal) }}
                </template>

                <template #item.dataPedido="{ item }">
                  {{ formatDate(item.dataPedido) }}
                </template>

                <template #item.estado="{ item }">
                  <v-chip
                    :color="getStatusColor(item.estado)"
                    size="small"
                    variant="flat"
                  >
                    {{ item.estado }}
                  </v-chip>
                </template>

                <template #item.actions="{ item }">
                  <v-btn
                    icon="mdi-eye"
                    size="small"
                    variant="text"
                    color="blue"
                    @click="viewOrder(item)"
                  />

                  <v-btn
                    icon="mdi-pencil"
                    size="small"
                    variant="text"
                    color="#c07d33"
                    @click="editOrder(item)"
                  />

                  <v-btn
                    icon="mdi-delete"
                    size="small"
                    variant="text"
                    color="error"
                    @click="deleteOrder(item)"
                  />
                </template>
              </v-data-table>
            </div>
          </v-card-text>
        </v-card>

        <!-- Formulário de pedido -->
        <v-dialog
          v-model="dialog"
          max-width="650"
          persistent
          scrollable
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="lg">
            <v-card-title class="bg-grey-lighten-4 py-4">
              {{ editingOrder ? 'Editar pedido' : 'Registar pedido' }}
            </v-card-title>

            <v-card-text class="pt-5">
              <v-form @submit.prevent="saveOrder">
                <v-row>

                  <v-col cols="12">
                    <v-text-field
                      v-model="form.cliente"
                      label="Nome do cliente"
                      prepend-inner-icon="mdi-account"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-text-field
                      v-model="form.email"
                      label="E-mail do cliente"
                      prepend-inner-icon="mdi-email"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-text-field
                      v-model="form.produto"
                      label="Nome do produto"
                      prepend-inner-icon="mdi-package-variant"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="form.quantPedido"
                      label="Quantidade"
                      type="number"
                      min="1"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="form.precoUnitario"
                      label="Preço unitário (Kz)"
                      type="number"
                      min="0"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="form.dataPedido"
                      label="Data do pedido"
                      type="date"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-select
                      v-model="form.estado"
                      :items="orderStatuses"
                      label="Estado do pedido"
                      variant="plain"
                      density="comfortable"
                      bg-color="grey-lighten-4"
                      rounded="lg"
                      class="custom-input"
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-card color="#2c3e50" rounded="lg" flat>
                      <v-card-text class="d-flex justify-space-between">
                        <span class="text-white">
                          Valor total
                        </span>

                        <strong class="text-white">
                          {{ formatPrice(orderTotal) }}
                        </strong>
                      </v-card-text>
                    </v-card>
                  </v-col>

                </v-row>

                <div class="d-flex justify-end flex-wrap ga-2 mt-4">
                  <v-btn variant="text" @click="closeDialog">
                    Cancelar
                  </v-btn>

                  <v-btn color="#c07d33" type="submit">
                    Guardar pedido
                  </v-btn>
                </div>
              </v-form>
            </v-card-text>
          </v-card>
        </v-dialog>

        <!-- Detalhes do pedido -->
        <v-dialog
          v-model="detailsDialog"
          max-width="650"
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="lg" v-if="selectedOrder">
            <v-card-title class="bg-grey-lighten-4 py-4">
              Detalhes do pedido
            </v-card-title>

            <v-card-text class="pt-5">
              <div class="d-flex justify-space-between align-center mb-4">
                <h3 class="text-h6">
                  {{ selectedOrder.idPedido }}
                </h3>

                <v-chip
                  :color="getStatusColor(selectedOrder.estado)"
                  variant="flat"
                  size="small"
                >
                  {{ selectedOrder.estado }}
                </v-chip>
              </div>

              <v-divider class="mb-4" />

              <h3 class="text-subtitle-1 font-weight-bold mb-2">
                Dados do cliente
              </h3>

              <v-list density="comfortable">
                <v-list-item
                  prepend-icon="mdi-account"
                  title="Nome"
                  :subtitle="selectedOrder.cliente"
                />

                <v-list-item
                  prepend-icon="mdi-email"
                  title="E-mail"
                  :subtitle="selectedOrder.email"
                />

                <v-list-item
                  prepend-icon="mdi-phone"
                  title="Telefone"
                  :subtitle="selectedOrder.telefone"
                />
              </v-list>

              <v-divider class="my-3" />

              <h3 class="text-subtitle-1 font-weight-bold mb-2">
                Dados do produto
              </h3>

              <v-list density="comfortable">
                <v-list-item
                  prepend-icon="mdi-package-variant"
                  title="Produto"
                  :subtitle="selectedOrder.produto"
                />

                <v-list-item
                  prepend-icon="mdi-counter"
                  title="Quantidade"
                  :subtitle="String(selectedOrder.quantPedido)"
                />

                <v-list-item
                  prepend-icon="mdi-cash"
                  title="Preço unitário"
                  :subtitle="formatPrice(selectedOrder.precoUnitario)"
                />

                <v-list-item
                  prepend-icon="mdi-calendar"
                  title="Data do pedido"
                  :subtitle="formatDate(selectedOrder.dataPedido)"
                />
              </v-list>

              <v-divider class="my-3" />

              <div class="d-flex justify-space-between align-center">
                <strong>Valor total</strong>

                <h3 class="text-h6 font-weight-bold" style="color: #c07d33">
                  {{ formatPrice(selectedOrder.valorTotal) }}
                </h3>
              </div>
            </v-card-text>

            <v-card-actions class="pa-4 dialog-actions">
              <v-spacer />
              <v-btn variant="text" @click="detailsDialog = false">
                Fechar
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- Confirmação de eliminação -->
        <v-dialog v-model="deleteDialog" max-width="400">
          <v-card rounded="lg">
            <v-card-title>Eliminar pedido</v-card-title>

            <v-card-text>
              Tens a certeza de que pretendes eliminar este pedido?
            </v-card-text>

            <v-card-actions class="pa-4 dialog-actions">
              <v-spacer />

              <v-btn variant="text" @click="deleteDialog = false">
                Cancelar
              </v-btn>

              <v-btn color="error" @click="confirmDelete">
                Eliminar
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import SideBar from '~~/components/menu/SideBar.vue'

// Pesquisa e filtros
const search = ref('')
const selectedStatus = ref('Todos')

const statuses = [
  'Todos',
  'Pendente',
  'Processando',
  'Entregue',
  'Cancelado'
]

const orderStatuses = [
  'Pendente',
  'Processando',
  'Entregue',
  'Cancelado'
]

// Diálogos
const dialog = ref(false)
const detailsDialog = ref(false)
const deleteDialog = ref(false)

const selectedOrder = ref(null)
const editingOrder = ref(false)

// Formulário
const emptyForm = () => ({
  cliente: '',
  email: '',
  telefone: '',
  produto: '',
  quantPedido: 1,
  precoUnitario: 0,
  dataPedido: new Date().toISOString().slice(0, 10),
  estado: 'Pendente'
})

const form = ref(emptyForm())

// Dados fictícios
const orders = ref([
  {
    idPedido: 'PED-001',
    cliente: 'Ana Manuel',
    email: 'ana.manuel@email.com',
    telefone: '+244 923 000 111',
    produto: 'HP EliteBook 820 G4',
    quantPedido: 1,
    precoUnitario: 150000,
    valorTotal: 150000,
    dataPedido: '2026-04-10',
    estado: 'Entregue'
  },
  {
    idPedido: 'PED-002',
    cliente: 'Carlos Pedro',
    email: 'carlos.pedro@email.com',
    telefone: '+244 923 000 222',
    produto: 'Rato sem fios',
    quantPedido: 2,
    precoUnitario: 12000,
    valorTotal: 24000,
    dataPedido: '2026-04-12',
    estado: 'Processando'
  },
  {
    idPedido: 'PED-003',
    cliente: 'João Miguel',
    email: 'joao.miguel@email.com',
    telefone: '+244 923 000 444',
    produto: 'Teclado USB',
    quantPedido: 1,
    precoUnitario: 8500,
    valorTotal: 8500,
    dataPedido: '2026-04-15',
    estado: 'Pendente'
  },
  {
    idPedido: 'PED-004',
    cliente: 'Maria José',
    email: 'maria.jose@email.com',
    telefone: '+244 923 000 333',
    produto: 'Monitor HP',
    quantPedido: 1,
    precoUnitario: 95000,
    valorTotal: 95000,
    dataPedido: '2026-04-18',
    estado: 'Cancelado'
  }
])

// Cabeçalhos da tabela
const headers = [
  { title: 'N.º Pedido', key: 'idPedido' },
  { title: 'Cliente', key: 'cliente' },
  { title: 'Produto', key: 'produto' },
  { title: 'Quantidade', key: 'quantPedido' },
  { title: 'Data', key: 'dataPedido' },
  { title: 'Valor total', key: 'valorTotal' },
  { title: 'Estado', key: 'estado' },
  { title: 'Acções', key: 'actions', sortable: false }
]

// Cartões estatísticos
const summaryCards = computed(() => [
  {
    title: 'Total de pedidos',
    value: orders.value.length,
    icon: 'mdi-cart',
    color: '#c07d33'
  },
  {
    title: 'Pendentes',
    value: orders.value.filter(o => o.estado === 'Pendente').length,
    icon: 'mdi-clock-outline',
    color: '#c07d33'
  },
  {
    title: 'Processando',
    value: orders.value.filter(o => o.estado === 'Processando').length,
    icon: 'mdi-truck-fast',
    color: '#c07d33'
  },
  {
    title: 'Entregues',
    value: orders.value.filter(o => o.estado === 'Entregue').length,
    icon: 'mdi-check-circle',
    color: '#c07d33'
  }
])

// Filtrar pedidos
const filteredOrders = computed(() => {
  const term = (search.value || '').toLowerCase().trim()

  return orders.value.filter(order => {
    const matchesSearch =
      order.idPedido.toLowerCase().includes(term) ||
      order.cliente.toLowerCase().includes(term) ||
      order.produto.toLowerCase().includes(term)

    const matchesStatus =
      selectedStatus.value === 'Todos' ||
      order.estado === selectedStatus.value

    return matchesSearch && matchesStatus
  })
})

// Total do formulário
const orderTotal = computed(() =>
  Number(form.value.quantPedido || 0) *
  Number(form.value.precoUnitario || 0)
)

// Formatação
const formatPrice = value =>
  new Intl.NumberFormat('pt-AO').format(value) + ' Kz'

const formatDate = value =>
  new Intl.DateTimeFormat('pt-AO').format(
    new Date(value + 'T00:00:00')
  )

const getInitials = name =>
  name.split(' ')
    .map(part => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

// Cores dos estados
const getStatusColor = status => {
  const colors = {
    Pendente: 'warning',
    Processando: 'info',
    Entregue: 'success',
    Cancelado: 'error'
  }

  return colors[status] || 'grey'
}

// Abrir formulário
const openDialog = () => {
  editingOrder.value = false
  form.value = emptyForm()
  dialog.value = true
}

// Guardar pedido
const saveOrder = () => {
  if (
    !form.value.cliente.trim() ||
    !form.value.email.trim() ||
    !form.value.produto.trim() ||
    !form.value.dataPedido ||
    form.value.quantPedido < 1 ||
    form.value.precoUnitario < 0
  ) return

  if (editingOrder.value) {
    const index = orders.value.findIndex(
      o => o.idPedido === selectedOrder.value.idPedido
    )

    if (index !== -1) {
      orders.value[index] = {
        ...orders.value[index],
        ...form.value,
        valorTotal: orderTotal.value
      }
    }
  } else {
    orders.value.push({
      ...form.value,
      idPedido: `PED-${String(Date.now()).slice(-6)}`,
      valorTotal: orderTotal.value
    })
  }

  closeDialog()
}

// Editar pedido
const editOrder = order => {
  selectedOrder.value = order
  editingOrder.value = true

  form.value = {
    cliente: order.cliente,
    email: order.email,
    telefone: order.telefone,
    produto: order.produto,
    quantPedido: order.quantPedido,
    precoUnitario: order.precoUnitario,
    dataPedido: order.dataPedido,
    estado: order.estado
  }

  detailsDialog.value = false
  dialog.value = true
}

// Consultar pedido
const viewOrder = order => {
  selectedOrder.value = order
  detailsDialog.value = true
}

// Eliminar pedido
const deleteOrder = order => {
  selectedOrder.value = order
  deleteDialog.value = true
}

const confirmDelete = () => {
  orders.value = orders.value.filter(
    o => o.idPedido !== selectedOrder.value.idPedido
  )

  deleteDialog.value = false
  selectedOrder.value = null
}

// Fechar formulário
const closeDialog = () => {
  dialog.value = false
  editingOrder.value = false
  form.value = emptyForm()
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

.custom-input {
  width: 100%;
}

.custom-input :deep(.v-field) {
  border-radius: 12px;
}

.custom-input :deep(.v-field__input) {
  min-height: 48px;
}

:deep(.v-data-table__td),
:deep(.v-data-table__th) {
  white-space: nowrap;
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
