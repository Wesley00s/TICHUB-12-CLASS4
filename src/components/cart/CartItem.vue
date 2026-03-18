<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import { CartItem } from '../../model/cart.model'

export default defineComponent({
  name: 'CartItem',
  props: {
    item: {
      type: Object as PropType<CartItem>,
      required: true
    }
  },
  methods: {
    handleRemoveItem() {
      console.log(`Triggering remove all for product ID: ${this.item.product.id}`)
      this.$emit('remove-item', this.item.product.id)
    }
  }
})
</script>

<template>
  <div class="flex flex-col md:flex-row items-start md:items-center justify-between p-4 mb-4 border border-gray-200 rounded-lg shadow-sm bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">

    <div class="flex items-center gap-4 flex-1 w-full">
      <div>
        <h4 class="text-lg font-bold m-0 text-gray-900 dark:text-white">{{ item.product.name }}</h4>
        <p class="text-sm text-gray-500 dark:text-gray-400 m-0">Unit Price: $ {{ item.product.getPriceWithDiscount().toFixed(2) }}</p>
      </div>
    </div>

    <div class="flex flex-col sm:flex-row items-center gap-4 md:gap-6 mt-4 md:mt-0 w-full md:w-auto">

      <div class="flex flex-col items-center w-full sm:w-auto">
        <label class="text-xs text-gray-500 dark:text-gray-400 mb-1">Quantity</label>
        <InputNumber
          v-model="item.quantity"
          showButtons
          buttonLayout="horizontal"
          :min="1"
          inputClass="w-12 text-center"
          class="w-full sm:w-auto"
        />
      </div>

      <div class="text-center sm:text-right min-w-[100px] w-full sm:w-auto">
        <p class="text-sm text-gray-500 dark:text-gray-400 m-0">Subtotal</p>
        <p class="text-lg font-bold m-0 text-green-600 dark:text-green-400">
          $ {{ (item.product.getPriceWithDiscount() * item.quantity).toFixed(2) }}
        </p>
      </div>

      <Button
        label="Remove"
        severity="danger"
        outlined
        class="w-full sm:w-auto"
        @click="handleRemoveItem"
      />

    </div>
  </div>
</template>
