<script lang="ts">
import { defineComponent } from 'vue'
import { ProductModel } from './model/product.model'
import { CategoryModel } from './model/category.model'
import { CartModel } from './model/cart.model'
import ProductCard from './components/card/ProductCard.vue'
import CartItem from './components/cart/CartItem.vue'

export default defineComponent({
  name: 'App',
  components: {
    ProductCard,
    CartItem
  },
  data() {
    const categoryElectronics = new CategoryModel(1, 'Electronics')
    const categoryComputers = new CategoryModel(2, 'Computers')

    return {
      products: [
        new ProductModel(1, 'Xiaomi 13 Pro', 'High performance smartphone', 2000, categoryElectronics, 0.02),
        new ProductModel(2, 'Acer Nitro 5', 'Gamer notebook, RTX3050, 512GB SSD', 3500, categoryComputers, 0.1),
      ] as ProductModel[],
      cart: new CartModel(),
      isDarkMode: false
    }
  },
  mounted() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      this.isDarkMode = true
      document.documentElement.classList.add('dark')
    }
  },
  methods: {
    toggleTheme() {
      this.isDarkMode = !this.isDarkMode
      if (this.isDarkMode) {
        document.documentElement.classList.add('dark')
        console.log('Switched to dark theme.')
      } else {
        document.documentElement.classList.remove('dark')
        console.log('Switched to light theme.')
      }
    },
    onAddToCart(product: ProductModel, quantity: number) {
      console.log(`Processing addition of ${quantity} unit(s) of ${product.name} to cart.`)
      this.cart.addItem(product, quantity)
    },
    onRemoveItem(productId: number) {
      console.log(`Removing all units of product ID: ${productId}`)
      this.cart.removeItem(productId)
    },
    confirmClearCart() {
      this.$confirm.require({
        message: 'Are you sure you want to remove all items from the cart?',
        header: 'Clear Cart Confirmation',
        rejectProps: {
          label: 'Cancel',
          severity: 'secondary',
          outlined: true
        },
        acceptProps: {
          label: 'Yes, clear it',
          severity: 'danger'
        },
        accept: () => {
          this.cart.items = []
          console.log('Cart cleared successfully.')
        }
      })
    }
  },
})
</script>

<template>
  <main class="container mx-auto p-6 min-h-screen transition-colors duration-300">
    <ConfirmDialog></ConfirmDialog>

    <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <h1 class="text-4xl font-extrabold dark:text-white">Store</h1>
      <Button
        :label="isDarkMode ? '☀' : '🌒'"
        :severity="isDarkMode ? 'secondary' : 'contrast'"
        outlined
        @click="toggleTheme"
      />
    </header>

    <section>
      <h2 class="text-3xl font-bold mb-6 dark:text-white">Products List</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="product in products" :key="product.id">
          <ProductCard :product="product" @add-to-cart="onAddToCart" />
        </div>
      </div>
    </section>

    <hr class="my-10 border-gray-300 dark:border-gray-700" />

    <section>
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 class="text-3xl font-bold dark:text-white">Cart Details</h2>
        <Button
          v-if="cart.items.length > 0"
          label="Clear Cart"
          severity="danger"
          outlined
          @click="confirmClearCart"
        />
      </div>

      <Card v-if="cart.items.length === 0" class="shadow-sm border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
        <template #content>
          <div class="text-center p-8">
            <p class="text-lg text-gray-500 dark:text-gray-400">Your cart is currently empty.</p>
          </div>
        </template>
      </Card>

      <DataView v-else :value="cart.items" dataKey="product.id">
        <template #list="slotProps">
          <div class="flex flex-col w-full gap-4">
            <CartItem
              v-for="(item, index) in slotProps.items"
              :key="index"
              :item="item"
              @remove-item="onRemoveItem"
            />
          </div>
        </template>
      </DataView>

      <div v-if="cart.items.length > 0" class="mt-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md flex justify-end gap-8 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <p class="text-lg dark:text-gray-300"><strong>Total Items:</strong> {{ cart.getTotalItems() }}</p>
        <p class="text-xl font-bold text-green-600 dark:text-green-400"><strong>Final Price:</strong> $ {{ cart.getFinalPrice().toFixed(2) }}</p>
      </div>
    </section>
  </main>
</template>

<style>
</style>
