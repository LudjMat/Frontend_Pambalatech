

<template>
  <v-app>
    <Sidebar role="vendedor" />

    <v-main class="dashboard-main">
      <v-container fluid class="dashboard-container">

        <v-row>
          <!-- Card: Visitas -->
          <v-col
            v-for="card in cards"
            :key="card.title"
            cols="12"
            sm="6"
            md="6"
            lg="3"
          >
            <v-card
              color="#2c3e50"
              elevation="5"
              rounded="lg"
              class="stat-card"
            >
              <v-card-text>
                <v-row align="center" no-gutters>
                  <v-col cols="6">
                    <div class="text-white text-subtitle-1 mb-6">
                      {{ card.title }}
                    </div>

                    <v-icon :color="card.iconColor" size="40">
                      {{ card.icon }}
                    </v-icon>
                  </v-col>

                  <v-col cols="6">
                    <div class="text-white text-h4 font-weight-bold">
                      {{ card.value }}
                    </div>

                    <p class="text-grey-lighten-1 text-caption mt-2">
                      Pré-visualização mensal
                    </p>

                    <div class="d-flex align-center ga-1">
                      <v-icon
                        :color="card.trendColor"
                        size="small"
                      >
                        {{ card.trendIcon }}
                      </v-icon>

                      <span :class="card.trendClass">
                        {{ card.trend }}
                      </span>
                    </div>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Tendências mensais -->
          <v-col cols="12" lg="7">
            <v-card
              color="#2c3e50"
              elevation="5"
              rounded="lg"
              class="h-100"
            >
              <v-toolbar color="transparent" class="px-2">
                <v-toolbar-title class="text-white text-subtitle-1">
                  Tendências Mensais
                </v-toolbar-title>

                <v-spacer />

                <v-chip color="grey-darken-1" size="small" pill>
                  <span class="d-none d-sm-inline">
                    23 de Dezembro
                  </span>
                  <span class="d-sm-none">23/12</span>
                  <v-icon end size="small" color="#c07d33">
                    mdi-chevron-down-circle
                  </v-icon>
                </v-chip>
              </v-toolbar>

              <v-card-text class="pa-2 pa-sm-4">
                <div class="table-wrapper">
                  <v-data-table
                    :headers="headers"
                    :items="dasserts"
                    class="dattab"
                    density="comfortable"
                    items-per-page="5"
                    hide-default-footer
                    style="background-color: #f3f4f6; border-radius: 8px;"
                  />
                </div>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Resumo de actividades -->
          <v-col cols="12" lg="5">
            <v-card
              color="#2c3e50"
              elevation="5"
              rounded="lg"
              class="h-100 pa-2"
            >
              <v-card-title class="text-white text-subtitle-1">
                Resumo de actividades
              </v-card-title>

              <v-list bg-color="transparent">
                <v-list-item
                  v-for="activity in activities"
                  :key="activity.title"
                  :title="activity.title"
                  :subtitle="activity.time"
                  :prepend-icon="activity.icon"
                  class="text-white"
                />
              </v-list>
            </v-card>
          </v-col>
        </v-row>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '../../../../components/menu/SideBar.vue'

// Cartões do dashboard
const cards = ref([
  {
    title: 'Visitas',
    value: '234',
    icon: 'mdi-account-eye',
    iconColor: '#c07d33',
    trend: '+0.5%',
    trendIcon: 'mdi-trending-up',
    trendColor: '#059669',
    trendClass: 'text-success'
  },
  {
    title: 'Publicações',
    value: '24',
    icon: 'mdi-post-outline',
    iconColor: '#c07d33',
    trend: '-0.2%',
    trendIcon: 'mdi-trending-down',
    trendColor: 'red',
    trendClass: 'text-red'
  },
  {
    title: 'Vendas',
    value: '1549',
    icon: 'mdi-finance',
    iconColor: '#c07d33',
    trend: '+0.9%',
    trendIcon: 'mdi-trending-up',
    trendColor: '#059669',
    trendClass: 'text-success'
  },
  {
    title: 'Receita',
    value: '24',
    icon: 'mdi-cash',
    iconColor: '#c07d33',
    trend: '-0.6%',
    trendIcon: 'mdi-trending-down',
    trendColor: 'red',
    trendClass: 'text-red'
  }
])

// Cabeçalhos da tabela
const headers = [
  { title: 'Mês', key: 'month' },
  { title: 'Publicações', key: 'publications' },
  { title: 'Vendas', key: 'sales' },
  { title: 'Receita', key: 'revenue' }
]

// Dados mensais
const dasserts = ref([
  {
    month: 'Janeiro',
    publications: 12,
    sales: 20,
    revenue: '250.000 Kz'
  },
  {
    month: 'Fevereiro',
    publications: 15,
    sales: 25,
    revenue: '320.000 Kz'
  },
  {
    month: 'Março',
    publications: 18,
    sales: 30,
    revenue: '450.000 Kz'
  },
  {
    month: 'Abril',
    publications: 20,
    sales: 35,
    revenue: '520.000 Kz'
  }
])

// Actividades
const activities = ref([
  {
    title: 'Novo produto publicado',
    time: 'Há 10 minutos',
    icon: 'mdi-package-variant'
  },
  {
    title: 'Nova venda realizada',
    time: 'Há 30 minutos',
    icon: 'mdi-cart-check'
  },
  {
    title: 'Produto actualizado',
    time: 'Há 2 horas',
    icon: 'mdi-pencil'
  }
])
</script>

<style scoped>
.dashboard-main {
  background-color: #f3f4f6;
  min-height: 100vh;
  max-width: 100%;
  overflow-x: hidden;
}

.dashboard-container {
  padding: 16px;
  max-width: 100%;
}

.stat-card {
  min-height: 150px;
}

.stat-card :deep(.text-h4) {
  font-size: clamp(1.4rem, 4vw, 2rem) !important;
  line-height: 1.2;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Ecrãs pequenos */
@media (max-width: 600px) {
  .dashboard-container {
    padding: 12px;
  }

  .stat-card {
    min-height: 120px;
  }
}

/* Tablets */
@media (min-width: 600px) and (max-width: 960px) {
  .dashboard-container {
    padding: 16px;
  }
}

/* Computadores */
@media (min-width: 960px) {
  .dashboard-container {
    padding: 24px;
  }
}

/* Evita que a tabela force a largura do dashboard */
:deep(.v-table) {
  max-width: 100%;
}

:deep(.v-table__wrapper) {
  overflow-x: auto;
}

:deep(.v-data-table__td),
:deep(.v-data-table__th) {
  white-space: nowrap;
}
</style>
