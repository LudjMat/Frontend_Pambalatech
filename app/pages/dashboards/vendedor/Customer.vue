
<template>
  <v-app>
    <SideBar role="vendedor" />

    <v-main class="dashboard-main">
      <v-container fluid class="dashboard-container">

        <!-- Cabeçalho -->
        <v-row align="center" class="mb-4">
          <v-col cols="12" sm="7">
            <h1 class="text-h5 font-weight-bold">
              Gestão de Clientes
            </h1>
            <p class="text-grey-darken-1">
              Consulta e acompanha os clientes da tua loja.
            </p>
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

        <!-- Lista de clientes -->
        <v-card
          color="#2c3e50"
          rounded="lg"
          elevation="5"
          class="products-card"
        >
          <v-card-title
            class="text-white d-flex flex-wrap align-center ga-3 pa-4"
          >
            <span>Lista de clientes</span>

            <v-spacer />

            <v-chip color="#c07d33" variant="flat">
              {{ filteredClients.length }} clientes
            </v-chip>
          </v-card-title>

          <v-divider color="grey-darken-1" />

          <!-- Pesquisa e filtros -->
          <v-card-text class="pa-4">
            <v-row align="center">
              <v-col cols="12" md="8">
                <v-text-field
                  v-model="search"
                  label="Pesquisar cliente"
                  placeholder="Nome, e-mail ou telefone..."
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

              <v-col cols="12" md="4">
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
                :items="filteredClients"
                :items-per-page="5"
                class="product-table"
                density="comfortable"
                no-data-text="Nenhum cliente encontrado."
              >
                <!-- Cliente -->
                <template #item.name="{ item }">
                  <div class="d-flex align-center ga-3">
                    <v-avatar color="#c07d33" size="38">
                      <span class="text-white font-weight-bold">
                        {{ getInitials(item.name) }}
                      </span>
                    </v-avatar>

                    <span class="font-weight-medium">
                      {{ item.name }}
                    </span>
                  </div>
                </template>

                <!-- Estado -->
                <template #item.status="{ item }">
                  <v-chip
                    :color="getStatusColor(item.status)"
                    size="small"
                    variant="flat"
                  >
                    {{ item.status }}
                  </v-chip>
                </template>

                <!-- Total gasto -->
                <template #item.totalSpent="{ item }">
                  {{ formatPrice(item.totalSpent) }}
                </template>

                <!-- Acções -->
                <template #item.actions="{ item }">
                  <v-btn
                    icon="mdi-eye"
                    size="small"
                    variant="text"
                    color="blue"
                    @click="viewClient(item)"
                  />
                </template>
              </v-data-table>
            </div>
          </v-card-text>
        </v-card>

        <!-- Detalhes do cliente -->
        <v-dialog
          v-model="dialog"
          max-width="600"
          scrollable
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="lg" v-if="selectedClient">

            <v-card-title class="bg-grey-lighten-4 py-4">
              Dados do cliente
            </v-card-title>

            <v-card-text class="pt-5">
              <div class="d-flex align-center flex-wrap ga-4 mb-5">
                <v-avatar color="#c07d33" size="65">
                  <span class="text-white text-h5 font-weight-bold">
                    {{ getInitials(selectedClient.name) }}
                  </span>
                </v-avatar>

                <div>
                  <h3 class="text-h6">
                    {{ selectedClient.name }}
                  </h3>
                  <v-chip
                    :color="getStatusColor(selectedClient.status)"
                    size="small"
                  >
                    {{ selectedClient.status }}
                  </v-chip>
                </div>
              </div>

              <v-divider class="mb-4" />

              <v-list density="comfortable">
                <v-list-item
                  prepend-icon="mdi-email-outline"
                  title="E-mail"
                  :subtitle="selectedClient.email"
                />

                <v-list-item
                  prepend-icon="mdi-phone-outline"
                  title="Telefone"
                  :subtitle="selectedClient.phone"
                />

                <v-list-item
                  prepend-icon="mdi-map-marker-outline"
                  title="Endereço"
                  :subtitle="selectedClient.address"
                />

                <v-list-item
                  prepend-icon="mdi-calendar"
                  title="Data de registo"
                  :subtitle="formatDate(selectedClient.registeredAt)"
                />

                <v-list-item
                  prepend-icon="mdi-cart-outline"
                  title="Total de compras"
                  :subtitle="String(selectedClient.orders)"
                />

                <v-list-item
                  prepend-icon="mdi-cash"
                  title="Total gasto"
                  :subtitle="formatPrice(selectedClient.totalSpent)"
                />
              </v-list>
            </v-card-text>

            <v-card-actions class="pa-4 dialog-actions">
              <v-spacer />
              <v-btn variant="text" @click="closeDialog">
                Fechar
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

const search = ref('')
const selectedStatus = ref('Todos')

const dialog = ref(false)
const selectedClient = ref(null)

const statuses = ['Todos', 'Frequente', 'Não frequente']

const clients = ref([
  {
    id: 1,
    name: 'Ana Manuel',
    email: 'ana.manuel@email.com',
    phone: '+244 923 000 111',
    address: 'Luanda, Angola',
    status: 'Frequente',
    orders: 5,
    totalSpent: 450000,
    registeredAt: '2026-01-15'
  },
  {
    id: 2,
    name: 'Carlos Pedro',
    email: 'carlos.pedro@email.com',
    phone: '+244 923 000 222',
    address: 'Lubango, Angola',
    status: 'Frequente',
    orders: 3,
    totalSpent: 280000,
    registeredAt: '2026-02-10'
  },
  {
    id: 3,
    name: 'Maria José',
    email: 'maria.jose@email.com',
    phone: '+244 923 000 333',
    address: 'Benguela, Angola',
    status: 'Não frequente',
    orders: 0,
    totalSpent: 0,
    registeredAt: '2026-03-05'
  },
  {
    id: 4,
    name: 'João Miguel',
    email: 'joao.miguel@email.com',
    phone: '+244 923 000 444',
    address: 'Huambo, Angola',
    status: 'Frequente',
    orders: 8,
    totalSpent: 720000,
    registeredAt: '2026-04-12'
  }
])

const headers = [
  { title: 'Cliente', key: 'name' },
  { title: 'E-mail', key: 'email' },
  { title: 'Telefone', key: 'phone' },
  { title: 'Compras', key: 'orders' },
  { title: 'Total gasto', key: 'totalSpent' },
  { title: 'Estado', key: 'status' },
  { title: 'Acções', key: 'actions', sortable: false }
]

// Cartões estatísticos
const summaryCards = computed(() => [
  {
    title: 'Total de clientes',
    value: clients.value.length,
    icon: 'mdi-account-group',
    color: '#c07d33'
  },
  {
    title: 'Clientes frequentes',
    value: clients.value.filter(c => c.status === 'Frequente').length,
    icon: 'mdi-account-check',
    color: '#c07d33'
  },
  {
    title: 'Clientes não frequentes',
    value: clients.value.filter(c => c.status === 'Não frequentes').length,
    icon: 'mdi-account-off',
    color: '#c07d33'
  },
  {
    title: 'Total de compras',
    value: clients.value.reduce((total, c) => total + c.orders, 0),
    icon: 'mdi-cart-check',
    color: '#c07d33'
  }
])

// Pesquisa e filtros
const filteredClients = computed(() => {
  const term = (search.value || '').toLowerCase().trim()

  return clients.value.filter(client => {
    const matchesSearch =
      client.name.toLowerCase().includes(term) ||
      client.email.toLowerCase().includes(term) ||
      client.phone.includes(term)

    const matchesStatus =
      selectedStatus.value === 'Todos' ||
      client.status === selectedStatus.value

    return matchesSearch && matchesStatus
  })
})

// Formatação
const formatPrice = value =>
  new Intl.NumberFormat('pt-AO').format(value) + ' Kz'

const formatDate = value =>
  new Intl.DateTimeFormat('pt-AO').format(new Date(value))

const getInitials = name =>
  name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase()

const getStatusColor = status =>
  status === 'Frequente' ? 'success' : 'error'

// Abrir detalhes
const viewClient = client => {
  selectedClient.value = client
  dialog.value = true
}

const closeDialog = () => {
  dialog.value = false
  selectedClient.value = null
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
