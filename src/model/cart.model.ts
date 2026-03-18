import type { ProductModel } from './product.model'

export interface CartItem {
  product: ProductModel
  quantity: number
}

export class CartModel {
  constructor(public items: CartItem[] = []) {}

  public addItem(product: ProductModel, quantity: number): void {
    const existingItem = this.items.find((item) => item.product.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.items.push({ product, quantity })
    }
  }

  public removeUnit(productId: number): void {
    const existingItem = this.items.find((item) => item.product.id === productId)
    if (existingItem) {
      if (existingItem.quantity > 1) {
        existingItem.quantity -= 1
      } else {
        this.removeItem(productId)
      }
    }
  }

  public removeItem(productId: number): void {
    this.items = this.items.filter((item) => item.product.id !== productId)
  }

  public getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0)
  }

  public getFinalPrice(): number {
    return this.items.reduce((total, item) => {
      const price = item.product.getPriceWithDiscount()
      return total + price * item.quantity
    }, 0)
  }
}
