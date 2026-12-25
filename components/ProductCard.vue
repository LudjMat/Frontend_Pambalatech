<template>
  <v-card rounded="lg" elevation="2" class="product-card">
    <v-img
      :src="product.image || '/img/laptop.jpg'"
      height="190"
      cover
    >
      <v-chip
        color="#c07d33"
        class="ma-3"
        size="small"
      >
        {{ product.condition || 'Usado' }}
      </v-chip>
    </v-img>

    <v-card-text>
      <div class="text-grey text-caption">
        {{ product.category }}
      </div>

      <h3 class="product-name">{{ product.name }}</h3>

      <div class="d-flex align-center justify-space-between mt-3">
        <strong class="product-price">
          {{ product.price }}
        </strong>

        <v-btn
          icon="mdi-heart-outline"
          variant="text"
          color="#c07d33"
          size="small"
          aria-label="Adicionar aos favoritos"
        />
      </div>
    </v-card-text>

    <v-card-actions class="px-4 pb-4">
      <v-btn
        block
        color="#2c3e50"
        variant="flat"
        class="text-white"
        :to="product.to || '/catalogo'"
      >
        Ver produto
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.product-card {
  height: 100%;
  transition: transform 0.2s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-name {
  color: #2c3e50;
  font-size: 17px;
  margin-top: 8px;
}

.product-price {
  color: #c07d33;
  font-size: 18px;
}
</style>