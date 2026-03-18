<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { ProductModel } from '../../model/product.model'

export default defineComponent({
  name: 'ProductCard',
  props: {
    product: {
      type: Object as PropType<ProductModel>,
      required: true
    }
  },
  methods: {
    handleAddToCart() {
      console.log(`Triggering add-to-cart for product: ${this.product.name}`)
      this.$emit('add-to-cart', this.product, 1)
    }
  }
})
</script>

<template>
  <Card class="w-full shadow-lg rounded-xl overflow-hidden p-4">
    <template #header>
      <img :src="'https://picsum.photos/320?random=' + product.id" alt="Product Image" class="w-full h-48 object-cover rounded-t-lg" />
    </template>
    <template #title>
      <h3 class="text-xl font-bold truncate">{{ product.name }}</h3>
    </template>
    <template #content>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">Category: {{ product.category.title }}</p>
      <p class="mb-4 line-clamp-2">Description: {{ product.description }}</p>
      <p class="text-lg font-semibold text-green-600 dark:text-green-400">Price: $ {{ product.getPriceWithDiscount().toFixed(2) }}</p>
    </template>
    <template #footer>
      <Button label="Add to Cart" class="w-full mt-2" @click="handleAddToCart" />
    </template>
  </Card>
</template>
