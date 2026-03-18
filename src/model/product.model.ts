import type { CategoryModel } from './category.model'

export class ProductModel {
  constructor(
    public id: number,
    public name: string,
    public description: string,
    public price: number,
    public category: CategoryModel,
    public discount: number = 0,
  ) {}

  public getPriceWithDiscount(): number {
    return this.price * (1 - this.discount)
  }
}
