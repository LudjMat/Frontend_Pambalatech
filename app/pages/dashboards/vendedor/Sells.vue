
<template>
  <v-app>
    <SideBar role="vendedor" />

    <v-main class="dashboard-main">
      <v-container fluid class="dashboard-container">

        <!-- CABEÇALHO -->
        <div class="page-header">
          <div>
            <h1>Gestão de Vendas</h1>
            <p>Gere as vendas e acompanha os leilões dos teus produtos.</p>
          </div>

          <v-btn
            color="#c07d33"
            prepend-icon="mdi-plus"
            rounded="lg"
            class="action-btn"
            @click="openCreateDialog"
          >
            {{ activeTab === 'auctions' ? 'Criar leilão' : 'Nova venda' }}
          </v-btn>
        </div>

        <!-- INDICADORES -->
        <v-row class="mb-5">
          <v-col
            v-for="card in summaryCards"
            :key="card.title"
            cols="12"
            sm="6"
            lg="3"
          >
            <v-card class="summary-card" elevation="0">
              <div class="summary-content">
                <div>
                  <p>{{ card.title }}</p>
                  <h2>{{ card.value }}</h2>
                  <small>{{ card.description }}</small>
                </div>

                <div class="summary-icon" :style="{ background: card.bg }">
                  <v-icon :color="card.color" size="26">
                    {{ card.icon }}
                  </v-icon>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>

        <!-- NAVEGAÇÃO -->
        <v-card class="main-card" elevation="0">
          <v-tabs
            v-model="activeTab"
            color="#c07d33"
            class="custom-tabs"
            show-arrows
          >
            <v-tab value="overview">
              <v-icon start>mdi-view-dashboard-outline</v-icon>
              Visão geral
            </v-tab>

            <v-tab value="sales">
              <v-icon start>mdi-shopping-outline</v-icon>
              Vendas
            </v-tab>

            <v-tab value="auctions">
              <v-icon start>mdi-gavel</v-icon>
              Leilões
            </v-tab>
          </v-tabs>

          <v-divider />

          <v-window v-model="activeTab">

            <!-- VISÃO GERAL -->
            <v-window-item value="overview">
              <div class="section-content">
                <div class="section-heading">
                  <div>
                    <h3>Resumo da actividade</h3>
                    <p>Consulta o desempenho das vendas e dos leilões.</p>
                  </div>
                </div>

                <v-row>
                  <v-col cols="12" md="6">
                    <v-card class="overview-card" elevation="0">
                      <div class="overview-title">
                        <v-icon color="#c07d33">mdi-shopping-outline</v-icon>
                        <h3>Vendas recentes</h3>
                      </div>

                      <div
                        v-for="sale in recentSales"
                        :key="sale.idVenda"
                        class="activity-item"
                      >
                        <div>
                          <strong>{{ sale.produto }}</strong>
                          <p>{{ sale.cliente }} · {{ sale.idVenda }}</p>
                        </div>

                        <div class="activity-value">
                          <strong>{{ formatPrice(sale.valorTotal) }}</strong>
                          <v-chip
                            size="x-small"
                            :color="getSaleStatusColor(sale.estado)"
                          >
                            {{ sale.estado }}
                          </v-chip>
                        </div>
                      </div>

                      <div v-if="recentSales.length === 0" class="empty-state">
                        Não existem vendas registadas.
                      </div>

                      <v-btn
                        variant="text"
                        color="#c07d33"
                        class="mt-2"
                        @click="activeTab = 'sales'"
                      >
                        Ver todas as vendas
                        <v-icon end>mdi-arrow-right</v-icon>
                      </v-btn>
                    </v-card>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-card class="overview-card" elevation="0">
                      <div class="overview-title">
                        <v-icon color="#c07d33">mdi-gavel</v-icon>
                        <h3>Leilões recentes</h3>
                      </div>

                      <div
                        v-for="auction in recentAuctions"
                        :key="auction.idLeilao"
                        class="activity-item"
                      >
                        <div>
                          <strong>{{ auction.produto }}</strong>
                          <p>{{ auction.idLeilao }}</p>
                        </div>

                        <div class="activity-value">
                          <strong>{{ formatPrice(auction.maiorLance) }}</strong>
                          <v-chip
                            size="x-small"
                            :color="getAuctionStatusColor(auction.estado)"
                          >
                            {{ auction.estado }}
                          </v-chip>
                        </div>
                      </div>

                      <div v-if="recentAuctions.length === 0" class="empty-state">
                        Não existem leilões registados.
                      </div>

                      <v-btn
                        variant="text"
                        color="#c07d33"
                        class="mt-2"
                        @click="activeTab = 'auctions'"
                      >
                        Ver todos os leilões
                        <v-icon end>mdi-arrow-right</v-icon>
                      </v-btn>
                    </v-card>
                  </v-col>
                </v-row>
              </div>
            </v-window-item>

            <!-- VENDAS -->
            <v-window-item value="sales">
              <div class="section-content">
                <div class="section-heading">
                  <div>
                    <h3>Vendas realizadas</h3>
                    <p>Regista e acompanha as vendas dos teus produtos.</p>
                  </div>

                  <v-btn
                    color="#c07d33"
                    prepend-icon="mdi-plus"
                    rounded="lg"
                    class="action-btn"
                    @click="openCreateDialog"
                  >
                    Nova venda
                  </v-btn>
                </div>

                <!-- PESQUISA E FILTROS -->
                <v-row class="filter-row">
                  <v-col cols="12" md="7">
                    <v-text-field
                      v-model="salesSearch"
                      placeholder="Pesquisar por cliente, produto ou número..."
                      prepend-inner-icon="mdi-magnify"
                      variant="outlined"
                      density="comfortable"
                      hide-details
                      rounded="lg"
                    />
                  </v-col>

                  <v-col cols="12" md="5">
                    <v-select
                      v-model="salesStatus"
                      :items="saleStatuses"
                      label="Estado da venda"
                      variant="outlined"
                      density="comfortable"
                      hide-details
                      rounded="lg"
                    />
                  </v-col>
                </v-row>

                <!-- TABELA DE VENDAS -->
                <v-data-table
                  :headers="saleHeaders"
                  :items="filteredSales"
                  :items-per-page="5"
                  class="custom-table"
                  no-data-text="Nenhuma venda encontrada."
                >
                  <template #item.valorTotal="{ item }">
                    <strong>{{ formatPrice(item.valorTotal) }}</strong>
                  </template>

                  <template #item.dataVenda="{ item }">
                    {{ formatDate(item.dataVenda) }}
                  </template>

                  <template #item.estado="{ item }">
                    <v-chip
                      size="small"
                      :color="getSaleStatusColor(item.estado)"
                    >
                      {{ item.estado }}
                    </v-chip>
                  </template>

                  <template #item.actions="{ item }">
                    <div class="d-flex ga-1">
                      <v-btn
                        icon="mdi-eye-outline"
                        size="small"
                        variant="text"
                        color="blue"
                        @click="viewSale(item)"
                      />

                      <v-btn
                        icon="mdi-pencil-outline"
                        size="small"
                        variant="text"
                        color="orange"
                        @click="editSale(item)"
                      />

                      <v-btn
                        icon="mdi-delete-outline"
                        size="small"
                        variant="text"
                        color="red"
                        @click="askDelete('sale', item)"
                      />
                    </div>
                  </template>
                </v-data-table>
              </div>
            </v-window-item>

            <!-- LEILÕES -->
            <v-window-item value="auctions">
              <div class="section-content">
                <div class="section-heading">
                  <div>
                    <h3>Gestão de leilões</h3>
                    <p>Cria leilões e acompanha as propostas recebidas.</p>
                  </div>

                  <v-btn
                    color="#c07d33"
                    prepend-icon="mdi-plus"
                    rounded="lg"
                    class="action-btn"
                    @click="openCreateDialog"
                  >
                    Criar leilão
                  </v-btn>
                </div>

                <!-- PESQUISA E FILTROS -->
                <v-row class="filter-row">
                  <v-col cols="12" md="7">
                    <v-text-field
                      v-model="auctionSearch"
                      placeholder="Pesquisar por produto ou número..."
                      prepend-inner-icon="mdi-magnify"
                      variant="outlined"
                      density="comfortable"
                      hide-details
                      rounded="lg"
                    />
                  </v-col>

                  <v-col cols="12" md="5">
                    <v-select
                      v-model="auctionStatus"
                      :items="auctionStatuses"
                      label="Estado do leilão"
                      variant="outlined"
                      density="comfortable"
                      hide-details
                      rounded="lg"
                    />
                  </v-col>
                </v-row>

                <!-- TABELA DE LEILÕES -->
                <v-data-table
                  :headers="auctionHeaders"
                  :items="filteredAuctions"
                  :items-per-page="5"
                  class="custom-table"
                  no-data-text="Nenhum leilão encontrado."
                >
                  <template #item.precoInicial="{ item }">
                    {{ formatPrice(item.precoInicial) }}
                  </template>

                  <template #item.maiorLance="{ item }">
                    <strong class="highest-bid">
                      {{ formatPrice(item.maiorLance) }}
                    </strong>
                  </template>

                  <template #item.dataFim="{ item }">
                    {{ formatDate(item.dataFim) }}
                  </template>

                  <template #item.estado="{ item }">
                    <v-chip
                      size="small"
                      :color="getAuctionStatusColor(item.estado)"
                    >
                      {{ item.estado }}
                    </v-chip>
                  </template>

                  <template #item.actions="{ item }">
                    <div class="d-flex ga-1">
                      <v-btn
                        icon="mdi-eye-outline"
                        size="small"
                        variant="text"
                        color="blue"
                        @click="viewAuction(item)"
                      />

                      <v-btn
                        icon="mdi-pencil-outline"
                        size="small"
                        variant="text"
                        color="orange"
                        :disabled="item.estado !== 'Activo'"
                        @click="editAuction(item)"
                      />

                      <v-btn
                        icon="mdi-check-circle-outline"
                        size="small"
                        variant="text"
                        color="success"
                        :disabled="item.estado !== 'Activo'"
                        @click="finishAuction(item)"
                      />

                      <v-btn
                        icon="mdi-cancel"
                        size="small"
                        variant="text"
                        color="red"
                        :disabled="item.estado !== 'Activo'"
                        @click="cancelAuction(item)"
                      />
                    </div>
                  </template>
                </v-data-table>
              </div>
            </v-window-item>

          </v-window>
        </v-card>

        <!-- MODAL DE VENDA -->
        <v-dialog
          v-model="saleDialog"
          max-width="650"
          persistent
          scrollable
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="xl">
            <v-card-title class="dialog-title">
              {{ editingSale ? 'Editar venda' : 'Registar venda' }}
            </v-card-title>

            <v-card-text>
              <v-form ref="saleFormRef">
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="saleForm.cliente"
                      label="Nome do cliente"
                      variant="outlined"
                      :rules="requiredRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="saleForm.email"
                      label="Email do cliente"
                      variant="outlined"
                      :rules="emailRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="saleForm.telefone"
                      label="Telefone"
                      prepend-inner-icon="mdi-phone"
                      variant="outlined"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="saleForm.produto"
                      label="Produto"
                      variant="outlined"
                      :rules="requiredRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="saleForm.quantidade"
                      label="Quantidade"
                      type="number"
                      min="1"
                      variant="outlined"
                      :rules="quantityRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="saleForm.precoUnitario"
                      label="Preço unitário (Kz)"
                      type="number"
                      min="0"
                      variant="outlined"
                      :rules="priceRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="saleForm.dataVenda"
                      label="Data da venda"
                      type="date"
                      variant="outlined"
                      :rules="requiredRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-select
                      v-model="saleForm.estado"
                      :items="saleStatusesForm"
                      label="Estado"
                      variant="outlined"
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-card class="total-box" elevation="0">
                      <span>Valor total da venda</span>
                      <h2>{{ formatPrice(saleTotal) }}</h2>
                    </v-card>
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>

            <v-card-actions class="dialog-actions">
              <v-spacer />
              <v-btn variant="text" @click="saleDialog = false">
                Cancelar
              </v-btn>
              <v-btn
                color="#c07d33"
                rounded="lg"
                @click="saveSale"
              >
                Guardar venda
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- MODAL DE LEILÃO -->
        <v-dialog
          v-model="auctionDialog"
          max-width="650"
          persistent
          scrollable
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="xl">
            <v-card-title class="dialog-title">
              {{ editingAuction ? 'Editar leilão' : 'Criar leilão' }}
            </v-card-title>

            <v-card-text>
              <v-form ref="auctionFormRef">
                <v-row>
                  <v-col cols="12">
                    <v-text-field
                      v-model="auctionForm.produto"
                      label="Nome do produto"
                      variant="outlined"
                      :rules="requiredRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="auctionForm.precoInicial"
                      label="Preço inicial (Kz)"
                      type="number"
                      min="0"
                      variant="outlined"
                      :rules="priceRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model.number="auctionForm.incrementoMinimo"
                      label="Incremento mínimo (Kz)"
                      type="number"
                      min="1"
                      variant="outlined"
                      :rules="positiveRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="auctionForm.dataInicio"
                      label="Data de início"
                      type="date"
                      variant="outlined"
                      :rules="requiredRules"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="auctionForm.dataFim"
                      label="Data de encerramento"
                      type="date"
                      variant="outlined"
                      :rules="requiredRules"
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-card-text>

            <v-card-actions class="dialog-actions">
              <v-spacer />
              <v-btn variant="text" @click="auctionDialog = false">
                Cancelar
              </v-btn>
              <v-btn
                color="#c07d33"
                rounded="lg"
                @click="saveAuction"
              >
                Guardar leilão
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- MODAL DE DETALHES -->
        <v-dialog
          v-model="detailsDialog"
          max-width="550"
          scrollable
          :fullscreen="$vuetify.display.xs"
        >
          <v-card rounded="xl" v-if="selectedItem">
            <v-card-title class="dialog-title">
              {{ detailsType === 'sale' ? 'Detalhes da venda' : 'Detalhes do leilão' }}
            </v-card-title>

            <v-card-text>
              <template v-if="detailsType === 'sale'">
                <div class="details-grid">
                  <div>
                    <span>Número da venda</span>
                    <strong>{{ selectedItem.idVenda }}</strong>
                  </div>
                  <div>
                    <span>Cliente</span>
                    <strong>{{ selectedItem.cliente }}</strong>
                  </div>
                  <div>
                    <span>Email</span>
                    <strong>{{ selectedItem.email || 'Não informado' }}</strong>
                  </div>
                  <div>
                    <span>Telefone</span>
                    <strong>{{ selectedItem.telefone || 'Não informado' }}</strong>
                  </div>
                  <div>
                    <span>Produto</span>
                    <strong>{{ selectedItem.produto }}</strong>
                  </div>
                  <div>
                    <span>Quantidade</span>
                    <strong>{{ selectedItem.quantidade }}</strong>
                  </div>
                  <div>
                    <span>Preço unitário</span>
                    <strong>{{ formatPrice(selectedItem.precoUnitario) }}</strong>
                  </div>
                  <div>
                    <span>Valor total</span>
                    <strong>{{ formatPrice(selectedItem.valorTotal) }}</strong>
                  </div>
                  <div>
                    <span>Data</span>
                    <strong>{{ formatDate(selectedItem.dataVenda) }}</strong>
                  </div>
                  <div>
                    <span>Estado</span>
                    <v-chip
                      size="small"
                      :color="getSaleStatusColor(selectedItem.estado)"
                    >
                      {{ selectedItem.estado }}
                    </v-chip>
                  </div>
                </div>
              </template>

              <template v-else>
                <div class="details-grid">
                  <div>
                    <span>Número do leilão</span>
                    <strong>{{ selectedItem.idLeilao }}</strong>
                  </div>
                  <div>
                    <span>Produto</span>
                    <strong>{{ selectedItem.produto }}</strong>
                  </div>
                  <div>
                    <span>Preço inicial</span>
                    <strong>{{ formatPrice(selectedItem.precoInicial) }}</strong>
                  </div>
                  <div>
                    <span>Maior lance</span>
                    <strong class="highest-bid">
                      {{ formatPrice(selectedItem.maiorLance) }}
                    </strong>
                  </div>
                  <div>
                    <span>Incremento mínimo</span>
                    <strong>{{ formatPrice(selectedItem.incrementoMinimo) }}</strong>
                  </div>
                  <div>
                    <span>Número de propostas</span>
                    <strong>{{ selectedItem.numeroPropostas }}</strong>
                  </div>
                  <div>
                    <span>Data de início</span>
                    <strong>{{ formatDate(selectedItem.dataInicio) }}</strong>
                  </div>
                  <div>
                    <span>Data de encerramento</span>
                    <strong>{{ formatDate(selectedItem.dataFim) }}</strong>
                  </div>
                  <div>
                    <span>Vencedor</span>
                    <strong>{{ selectedItem.vencedor || 'Por determinar' }}</strong>
                  </div>
                  <div>
                    <span>Estado</span>
                    <v-chip
                      size="small"
                      :color="getAuctionStatusColor(selectedItem.estado)"
                    >
                      {{ selectedItem.estado }}
                    </v-chip>
                  </div>
                </div>
              </template>
            </v-card-text>

            <v-card-actions class="dialog-actions">
              <v-spacer />
              <v-btn
                color="#c07d33"
                rounded="lg"
                @click="detailsDialog = false"
              >
                Fechar
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- MODAL DE CONFIRMAÇÃO -->
        <v-dialog v-model="deleteDialog" max-width="420">
          <v-card rounded="xl" class="pa-4">
            <div class="text-center">
              <v-icon color="error" size="48">
                mdi-alert-circle-outline
              </v-icon>
              <h3 class="mt-3">Confirmar eliminação</h3>
              <p class="text-medium-emphasis mt-2">
                Tens a certeza de que pretendes eliminar esta venda?
                Esta operação não pode ser desfeita.
              </p>
            </div>

            <v-card-actions class="mt-4">
              <v-spacer />
              <v-btn variant="text" @click="deleteDialog = false">
                Cancelar
              </v-btn>
              <v-btn color="error" rounded="lg" @click="confirmDelete">
                Eliminar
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
import { ref, computed } from 'vue'
import SideBar from '~~/components/menu/SideBar.vue'

// NAVEGAÇÃO
const activeTab = ref('overview')

// PESQUISA E FILTROS
const salesSearch = ref('')
const salesStatus = ref('Todos')
const auctionSearch = ref('')
const auctionStatus = ref('Todos')

// ESTADOS
const saleStatuses = [
  'Todos',
  'Pendente',
  'Pago',
  'Enviado',
  'Concluído',
  'Cancelado'
]

const saleStatusesForm = [
  'Pendente',
  'Pago',
  'Enviado',
  'Concluído',
  'Cancelado'
]

const auctionStatuses = [
  'Todos',
  'Activo',
  'Concluído',
  'Cancelado'
]

// CABEÇALHOS DAS TABELAS
const saleHeaders = [
  { title: 'N.º Venda', key: 'idVenda' },
  { title: 'Cliente', key: 'cliente' },
  { title: 'Produto', key: 'produto' },
  { title: 'Quantidade', key: 'quantidade' },
  { title: 'Data', key: 'dataVenda' },
  { title: 'Valor total', key: 'valorTotal' },
  { title: 'Estado', key: 'estado' },
  { title: 'Acções', key: 'actions', sortable: false }
]

const auctionHeaders = [
  { title: 'N.º Leilão', key: 'idLeilao' },
  { title: 'Produto', key: 'produto' },
  { title: 'Preço inicial', key: 'precoInicial' },
  { title: 'Maior lance', key: 'maiorLance' },
  { title: 'Propostas', key: 'numeroPropostas' },
  { title: 'Encerramento', key: 'dataFim' },
  { title: 'Estado', key: 'estado' },
  { title: 'Acções', key: 'actions', sortable: false }
]

// DADOS DEMONSTRATIVOS DAS VENDAS
const sales = ref([
  {
    idVenda: 'VEN-001',
    cliente: 'Ana Manuel',
    email: 'ana.manuel@email.com',
    telefone: '+244 923 000 111',
    produto: 'HP EliteBook 820 G4',
    quantidade: 1,
    precoUnitario: 150000,
    valorTotal: 150000,
    dataVenda: '2026-12-18',
    estado: 'Concluído'
  },
  {
    idVenda: 'VEN-002',
    cliente: 'Carlos Pedro',
    email: 'carlos.pedro@email.com',
    telefone: '+244 923 000 222',
    produto: 'Rato sem fios',
    quantidade: 2,
    precoUnitario: 12000,
    valorTotal: 24000,
    dataVenda: '2026-12-19',
    estado: 'Pago'
  },
  {
    idVenda: 'VEN-003',
    cliente: 'Maria José',
    email: 'maria.jose@email.com',
    telefone: '+244 923 000 333',
    produto: 'Monitor HP',
    quantidade: 1,
    precoUnitario: 95000,
    valorTotal: 95000,
    dataVenda: '2026-12-20',
    estado: 'Pendente'
  },
  {
    idVenda: 'VEN-004',
    cliente: 'João Miguel',
    email: 'joao.miguel@email.com',
    telefone: '+244 923 000 444',
    produto: 'Teclado USB',
    quantidade: 1,
    precoUnitario: 8500,
    valorTotal: 8500,
    dataVenda: '2026-12-21',
    estado: 'Enviado'
  },
  {
    idVenda: 'VEN-005',
    cliente: 'Paulo António',
    email: 'paulo@email.com',
    telefone: '+244 923 000 555',
    produto: 'Dell Latitude',
    quantidade: 1,
    precoUnitario: 220000,
    valorTotal: 220000,
    dataVenda: '2026-12-22',
    estado: 'Concluído'
  }
])

// DADOS DEMONSTRATIVOS DOS LEILÕES
const auctions = ref([
  {
    idLeilao: 'LEI-001',
    produto: 'HP EliteBook 820 G4',
    precoInicial: 120000,
    maiorLance: 145000,
    incrementoMinimo: 5000,
    numeroPropostas: 8,
    dataInicio: '2026-12-20',
    dataFim: '2026-12-30',
    estado: 'Activo',
    vencedor: null
  },
  {
    idLeilao: 'LEI-002',
    produto: 'Monitor Samsung 24"',
    precoInicial: 75000,
    maiorLance: 95000,
    incrementoMinimo: 5000,
    numeroPropostas: 5,
    dataInicio: '2026-12-15',
    dataFim: '2026-12-22',
    estado: 'Concluído',
    vencedor: 'Carlos Pedro'
  },
  {
    idLeilao: 'LEI-003',
    produto: 'Dell Latitude 7490',
    precoInicial: 180000,
    maiorLance: 195000,
    incrementoMinimo: 5000,
    numeroPropostas: 3,
    dataInicio: '2026-12-22',
    dataFim: '2026-12-28',
    estado: 'Activo',
    vencedor: null
  },
  {
    idLeilao: 'LEI-004',
    produto: 'Teclado mecânico',
    precoInicial: 25000,
    maiorLance: 30000,
    incrementoMinimo: 2500,
    numeroPropostas: 2,
    dataInicio: '2026-12-10',
    dataFim: '2026-12-18',
    estado: 'Cancelado',
    vencedor: null
  }
])

// INDICADORES
const summaryCards = computed(() => {
  const completedSales = sales.value.filter(
    sale => sale.estado === 'Concluído'
  )

  const revenue = completedSales.reduce(
    (total, sale) => total + sale.valorTotal,
    0
  )

  return [
    {
      title: 'Total de vendas',
      value: sales.value.length,
      description: 'Vendas registadas',
      icon: 'mdi-shopping-outline',
      color: '#c07d33',
      bg: '#fff3e0'
    },
    {
      title: 'Receita realizada',
      value: formatPrice(revenue),
      description: 'Vendas concluídas',
      icon: 'mdi-cash-multiple',
      color: '#2e7d32',
      bg: '#e8f5e9'
    },
    {
      title: 'Leilões activos',
      value: auctions.value.filter(a => a.estado === 'Activo').length,
      description: 'A decorrer',
      icon: 'mdi-gavel',
      color: '#1976d2',
      bg: '#e3f2fd'
    },
    {
      title: 'Leilões concluídos',
      value: auctions.value.filter(a => a.estado === 'Concluído').length,
      description: 'Finalizados',
      icon: 'mdi-check-circle-outline',
      color: '#7b1fa2',
      bg: '#f3e5f5'
    }
  ]
})

// VENDAS FILTRADAS
const filteredSales = computed(() => {
  const term = salesSearch.value.toLowerCase().trim()

  return sales.value.filter(sale => {
    const matchesSearch =
      sale.idVenda.toLowerCase().includes(term) ||
      sale.cliente.toLowerCase().includes(term) ||
      sale.produto.toLowerCase().includes(term)

    const matchesStatus =
      salesStatus.value === 'Todos' ||
      sale.estado === salesStatus.value

    return matchesSearch && matchesStatus
  })
})

// LEILÕES FILTRADOS
const filteredAuctions = computed(() => {
  const term = auctionSearch.value.toLowerCase().trim()

  return auctions.value.filter(auction => {
    const matchesSearch =
      auction.idLeilao.toLowerCase().includes(term) ||
      auction.produto.toLowerCase().includes(term)

    const matchesStatus =
      auctionStatus.value === 'Todos' ||
      auction.estado === auctionStatus.value

    return matchesSearch && matchesStatus
  })
})

// ACTIVIDADE RECENTE
const recentSales = computed(() => sales.value.slice(0, 4))
const recentAuctions = computed(() => auctions.value.slice(0, 4))

// FORMULÁRIO DE VENDA
const saleDialog = ref(false)
const editingSale = ref(false)
const saleFormRef = ref(null)
const editingSaleId = ref(null)

const emptySaleForm = () => ({
  cliente: '',
  email: '',
  telefone: '',
  produto: '',
  quantidade: 1,
  precoUnitario: 0,
  dataVenda: new Date().toISOString().slice(0, 10),
  estado: 'Pendente'
})

const saleForm = ref(emptySaleForm())

const saleTotal = computed(() => {
  const quantity = Number(saleForm.value.quantidade) || 0
  const price = Number(saleForm.value.precoUnitario) || 0

  return quantity * price
})

// FORMULÁRIO DE LEILÃO
const auctionDialog = ref(false)
const editingAuction = ref(false)
const auctionFormRef = ref(null)
const editingAuctionId = ref(null)

const emptyAuctionForm = () => ({
  produto: '',
  precoInicial: 0,
  incrementoMinimo: 1000,
  dataInicio: new Date().toISOString().slice(0, 10),
  dataFim: ''
})

const auctionForm = ref(emptyAuctionForm())

// DETALHES
const detailsDialog = ref(false)
const detailsType = ref('sale')
const selectedItem = ref(null)

// ELIMINAÇÃO
const deleteDialog = ref(false)
const itemToDelete = ref(null)

// NOTIFICAÇÃO
const snackbar = ref({
  show: false,
  message: '',
  color: 'success'
})

// REGRAS DE VALIDAÇÃO
const requiredRules = [
  value => !!value || 'Este campo é obrigatório.'
]

const emailRules = [
  value => !!value || 'O email é obrigatório.',
  value => /.+@.+\..+/.test(value) || 'Email inválido.'
]

const quantityRules = [
  value => Number(value) >= 1 || 'A quantidade deve ser pelo menos 1.'
]

const priceRules = [
  value => value !== null && value !== '' && Number(value) >= 0
    || 'Introduz um preço válido.'
]

const positiveRules = [
  value => Number(value) > 0 || 'O valor deve ser superior a zero.'
]

// FORMATAÇÃO
function formatPrice(value) {
  return new Intl.NumberFormat('pt-AO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(Number(value) || 0) + ' Kz'
}

function formatDate(value) {
  if (!value) return '—'

  const [year, month, day] = value.split('-')
  return `${day}/${month}/${year}`
}

function getSaleStatusColor(status) {
  const colors = {
    Pendente: 'warning',
    Pago: 'info',
    Enviado: 'primary',
    Concluído: 'success',
    Cancelado: 'error'
  }

  return colors[status] || 'grey'
}

function getAuctionStatusColor(status) {
  const colors = {
    Activo: 'success',
    Concluído: 'info',
    Cancelado: 'error'
  }

  return colors[status] || 'grey'
}

function showMessage(message, color = 'success') {
  snackbar.value = {
    show: true,
    message,
    color
  }
}

// ABRIR FORMULÁRIOS
function openCreateDialog() {
  if (activeTab.value === 'auctions') {
    editingAuction.value = false
    editingAuctionId.value = null
    auctionForm.value = emptyAuctionForm()
    auctionDialog.value = true
  } else {
    editingSale.value = false
    editingSaleId.value = null
    saleForm.value = emptySaleForm()
    saleDialog.value = true
  }
}

// REGISTAR / EDITAR VENDA
async function saveSale() {
  const { valid } = await saleFormRef.value.validate()

  if (!valid) return

  if (Number(saleForm.value.quantidade) < 1) {
    showMessage('A quantidade deve ser pelo menos 1.', 'error')
    return
  }

  const saleData = {
    ...saleForm.value,
    quantidade: Number(saleForm.value.quantidade),
    precoUnitario: Number(saleForm.value.precoUnitario),
    valorTotal: saleTotal.value
  }

  if (editingSale.value) {
    const index = sales.value.findIndex(
      sale => sale.idVenda === editingSaleId.value
    )

    if (index !== -1) {
      sales.value[index] = {
        ...sales.value[index],
        ...saleData
      }
    }

    showMessage('Venda actualizada com sucesso.')
  } else {
    sales.value.unshift({
      idVenda: generateId('VEN'),
      ...saleData
    })

    showMessage('Venda registada com sucesso.')
  }

  saleDialog.value = false
  saleForm.value = emptySaleForm()
}

function editSale(sale) {
  editingSale.value = true
  editingSaleId.value = sale.idVenda

  saleForm.value = {
    cliente: sale.cliente,
    email: sale.email,
    telefone: sale.telefone,
    produto: sale.produto,
    quantidade: sale.quantidade,
    precoUnitario: sale.precoUnitario,
    dataVenda: sale.dataVenda,
    estado: sale.estado
  }

  saleDialog.value = true
}

function viewSale(sale) {
  selectedItem.value = sale
  detailsType.value = 'sale'
  detailsDialog.value = true
}

// REGISTAR / EDITAR LEILÃO
async function saveAuction() {
  const { valid } = await auctionFormRef.value.validate()

  if (!valid) return

  if (auctionForm.value.dataFim < auctionForm.value.dataInicio) {
    showMessage(
      'A data de encerramento não pode ser anterior à data de início.',
      'error'
    )
    return
  }

  const auctionData = {
    ...auctionForm.value,
    precoInicial: Number(auctionForm.value.precoInicial),
    incrementoMinimo: Number(auctionForm.value.incrementoMinimo)
  }

  if (editingAuction.value) {
    const index = auctions.value.findIndex(
      auction => auction.idLeilao === editingAuctionId.value
    )

    if (index !== -1) {
      auctions.value[index] = {
        ...auctions.value[index],
        ...auctionData
      }
    }

    showMessage('Leilão actualizado com sucesso.')
  } else {
    auctions.value.unshift({
      idLeilao: generateId('LEI'),
      ...auctionData,
      maiorLance: Number(auctionData.precoInicial),
      numeroPropostas: 0,
      estado: 'Activo',
      vencedor: null
    })

    showMessage('Leilão criado com sucesso.')
  }

  auctionDialog.value = false
  auctionForm.value = emptyAuctionForm()
}

function editAuction(auction) {
  editingAuction.value = true
  editingAuctionId.value = auction.idLeilao

  auctionForm.value = {
    produto: auction.produto,
    precoInicial: auction.precoInicial,
    incrementoMinimo: auction.incrementoMinimo,
    dataInicio: auction.dataInicio,
    dataFim: auction.dataFim
  }

  auctionDialog.value = true
}

function viewAuction(auction) {
  selectedItem.value = auction
  detailsType.value = 'auction'
  detailsDialog.value = true
}

// ENCERRAR LEILÃO
function finishAuction(auction) {
  const index = auctions.value.findIndex(
    item => item.idLeilao === auction.idLeilao
  )

  if (index === -1) return

  if (auction.numeroPropostas > 0) {
    auctions.value[index] = {
      ...auction,
      estado: 'Concluído',
      vencedor: auction.vencedor || 'Vencedor não identificado'
    }
  } else {
    auctions.value[index] = {
      ...auction,
      estado: 'Concluído',
      vencedor: null
    }
  }

  showMessage('Leilão encerrado com sucesso.')
}

// CANCELAR LEILÃO
function cancelAuction(auction) {
  const index = auctions.value.findIndex(
    item => item.idLeilao === auction.idLeilao
  )

  if (index === -1) return

  auctions.value[index] = {
    ...auction,
    estado: 'Cancelado'
  }

  showMessage('Leilão cancelado.', 'warning')
}

// ELIMINAR VENDA
function askDelete(type, item) {
  itemToDelete.value = {
    type,
    id: item.idVenda
  }

  deleteDialog.value = true
}

function confirmDelete() {
  if (!itemToDelete.value) return

  if (itemToDelete.value.type === 'sale') {
    sales.value = sales.value.filter(
      sale => sale.idVenda !== itemToDelete.value.id
    )

    showMessage('Venda eliminada com sucesso.')
  }

  deleteDialog.value = false
  itemToDelete.value = null
}

// GERAR IDENTIFICADORES
function generateId(prefix) {
  return `${prefix}-${Date.now().toString().slice(-6)}`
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

/* CARTÕES DE INDICADORES */
.summary-card {
  padding: 20px;
  border-radius: 14px;
  background: white;
  height: 100%;
  border: 1px solid #eeeeee;
}

.summary-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.summary-content p {
  color: #777;
  font-size: 13px;
  margin-bottom: 8px;
}

.summary-content h2 {
  color: #2c3e50;
  font-size: 23px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.summary-content small {
  color: #999;
  font-size: 11px;
}

.summary-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* CARTÃO PRINCIPAL */
.main-card {
  border-radius: 14px;
  background: white;
  border: 1px solid #eeeeee;
  overflow: hidden;
}

.custom-tabs {
  padding: 0 15px;
}

.section-content {
  padding: 24px;
}

.section-heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.section-heading h3 {
  font-size: 18px;
  color: #2c3e50;
  font-weight: 700;
}

.section-heading p {
  color: #888;
  font-size: 13px;
  margin-top: 5px;
}

/* PESQUISA */
.filter-row {
  margin-bottom: 15px;
}

/* TABELAS */
.custom-table {
  border-radius: 10px;
}

.custom-table :deep(.v-table__wrapper) {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.custom-table :deep(th) {
  background: #f8f8f8 !important;
  color: #555 !important;
  font-weight: 600 !important;
  font-size: 13px !important;
  white-space: nowrap;
}

.custom-table :deep(td) {
  font-size: 13px;
  color: #555;
  white-space: nowrap;
}

.highest-bid {
  color: #2e7d32;
}

/* VISÃO GERAL */
.overview-card {
  padding: 20px;
  border: 1px solid #eeeeee;
  border-radius: 12px;
  height: 100%;
}

.overview-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.overview-title h3 {
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
}

.activity-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #eeeeee;
}

.activity-item strong {
  color: #2c3e50;
  font-size: 13px;
}

.activity-item p {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}

.activity-value {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.empty-state {
  text-align: center;
  padding: 25px 10px;
  color: #999;
  font-size: 13px;
}

/* FORMULÁRIOS */
.dialog-title {
  padding: 22px 24px;
  font-size: 19px;
  font-weight: 700;
  color: #2c3e50;
}

.dialog-actions {
  padding: 16px 24px 20px;
  flex-wrap: wrap;
  gap: 8px;
}

.total-box {
  background: #fff8ee;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #f2dfc6;
}

.total-box span {
  color: #777;
  font-size: 13px;
}

.total-box h2 {
  color: #c07d33;
  font-size: 22px;
  margin-top: 5px;
}

/* DETALHES */
.details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.details-grid div {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.details-grid span {
  color: #999;
  font-size: 12px;
}

.details-grid strong {
  color: #2c3e50;
  font-size: 14px;
  overflow-wrap: anywhere;
}

/* RESPONSIVIDADE */
@media (max-width: 768px) {
  .dashboard-container {
    padding: 16px;
  }

  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .section-content {
    padding: 16px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .action-btn {
    width: 100%;
  }

  .custom-tabs {
    padding: 0 4px;
  }

  .details-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .dashboard-container {
    padding: 12px;
  }

  .summary-card {
    padding: 16px;
  }

  .summary-content h2 {
    font-size: 19px;
  }

  .page-header h1 {
    font-size: 21px;
  }

  .section-content {
    padding: 12px;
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
