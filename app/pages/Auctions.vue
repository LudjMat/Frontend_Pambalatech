<template>
  <v-app>
    <AppMenu />
    <v-main>
      <v-container fluid class="pa-4 pa-sm-6">
    <div class="d-flex justify-space-between align-center flex-wrap ga-3">
      <div>
        <h1 class="page-title">Leilões</h1>
        <p class="page-description">
          Descobre produtos disponíveis em leilão.
        </p>
      </div>

      <v-btn color="#c07d33" prepend-icon="mdi-gavel" class="auction-cta">
        Participar num leilão
      </v-btn>
    </div>

    <v-row class="mt-5">
      <v-col
        v-for="auction in auctions"
        :key="auction.name"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card rounded="lg" elevation="2">
          <v-img :src="auction.image" height="200" cover />

          <v-card-text>
            <h3>{{ auction.name }}</h3>

            <p class="text-grey mt-2">
              {{ auction.description }}
            </p>

            <div class="d-flex justify-space-between mt-4">
              <span>Oferta atual:</span>
              <strong class="text-brown">
                {{ auction.price }}
              </strong>
            </div>

            <v-chip
              color="success"
              size="small"
              class="mt-3"
            >
              {{ auction.status }}
            </v-chip>
          </v-card-text>

          <v-card-actions class="pa-4">
            <v-btn block color="#2c3e50" class="text-white">
              Ver leilão
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <v-alert type="info" variant="tonal" class="mt-5">
      Os leilões serão apresentados quando estiverem disponíveis.
    </v-alert>
      </v-container>
    </v-main>
    <Footer />
  </v-app>
</template>

<script setup>
import AppMenu from '../../components/menu/AppMenu.vue'
import Footer from '../../components/footer.vue'

const auctions = [
  {
    name: 'Portátil HP EliteBook',
    description: 'Computador portátil em segunda mão.',
    price: '150.000 Kz',
    image: '/img/laptop.jpg',
    status: 'Exemplo'
  }
]
</script>

<style scoped>
.page-title {
  color: #2c3e50;
  font-size: clamp(24px, 5vw, 28px);
  font-weight: 700;
}
.page-description {
  color: #777;
}

@media (max-width: 600px) {
  .auction-cta {
    width: 100%;
  }
}
</style>