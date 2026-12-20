
export type CafeProduct = {
  id: string
  name: string
  description: string
  price: number | null
  image: string
}

export type DrinkItem = CafeProduct

export type DrinkCategory = {
  id: string
  name: string
  description: string
  items: DrinkItem[]
}

export type SmallHungerItem = CafeProduct & {
  imageFile: string
}
