export type Size = "small" | "medium" | "large"
export type MilkOption = "whole" | "oat" | "almond" | "soy" | "coconut" | "none"
export type Extra = "extra-shot" | "vanilla" | "caramel" | "hazelnut" | "whipped-cream" | "chocolate"

export interface MenuItem {
  id: string
  name: string
  description: string
  basePrice: number
  image: string
  category: "espresso" | "specialty" | "cold" | "non-coffee"
}

export interface CartItem {
  id: string
  menuItem: MenuItem
  size: Size
  milk: MilkOption
  extras: Extra[]
  quantity: number
}

export const sizeLabels: Record<Size, string> = {
  small: "Small (8oz)",
  medium: "Medium (12oz)",
  large: "Large (16oz)",
}

export const sizePriceModifiers: Record<Size, number> = {
  small: 0,
  medium: 0.75,
  large: 1.5,
}

export const milkLabels: Record<MilkOption, string> = {
  whole: "Whole Milk",
  oat: "Oat Milk (+$0.60)",
  almond: "Almond Milk (+$0.60)",
  soy: "Soy Milk (+$0.60)",
  coconut: "Coconut Milk (+$0.60)",
  none: "No Milk",
}

export const milkPriceModifiers: Record<MilkOption, number> = {
  whole: 0,
  oat: 0.6,
  almond: 0.6,
  soy: 0.6,
  coconut: 0.6,
  none: 0,
}

export const extraLabels: Record<Extra, string> = {
  "extra-shot": "Extra Shot (+$0.75)",
  vanilla: "Vanilla Syrup (+$0.50)",
  caramel: "Caramel Syrup (+$0.50)",
  hazelnut: "Hazelnut Syrup (+$0.50)",
  "whipped-cream": "Whipped Cream (+$0.50)",
  chocolate: "Chocolate Drizzle (+$0.50)",
}

export const extraPriceModifiers: Record<Extra, number> = {
  "extra-shot": 0.75,
  vanilla: 0.5,
  caramel: 0.5,
  hazelnut: 0.5,
  "whipped-cream": 0.5,
  chocolate: 0.5,
}

export const menuItems: MenuItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    description: "A bold, concentrated shot of our single-origin beans. Rich crema with notes of dark chocolate and toasted walnut.",
    basePrice: 3.5,
    image: "/images/espresso.jpg",
    category: "espresso",
  },
  {
    id: "latte",
    name: "Latte",
    description: "Silky steamed milk meets a double shot of espresso, creating a smooth and balanced classic.",
    basePrice: 5.0,
    image: "/images/latte.jpg",
    category: "espresso",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and velvety foam. The perfect ratio for morning ritual.",
    basePrice: 4.75,
    image: "/images/cappuccino.jpg",
    category: "espresso",
  },
  {
    id: "flat-white",
    name: "Flat White",
    description: "Velvety microfoam over a ristretto double shot. Bold espresso character with a smooth, creamy finish.",
    basePrice: 5.25,
    image: "/images/flat-white.jpg",
    category: "specialty",
  },
  {
    id: "mocha",
    name: "Mocha",
    description: "House-made chocolate meets espresso and steamed milk. A luxurious blend of coffee and cocoa.",
    basePrice: 5.5,
    image: "/images/mocha.jpg",
    category: "specialty",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Steeped for 20 hours, our cold brew delivers deep chocolate and caramel notes served over ice.",
    basePrice: 4.5,
    image: "/images/cold-brew.jpg",
    category: "cold",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    description: "Ceremonial grade matcha whisked with your choice of milk. Earthy, vibrant, and naturally energizing.",
    basePrice: 5.75,
    image: "/images/matcha-latte.jpg",
    category: "non-coffee",
  },
]

export function calculateItemPrice(item: CartItem): number {
  const base = item.menuItem.basePrice
  const sizeExtra = sizePriceModifiers[item.size]
  const milkExtra = milkPriceModifiers[item.milk]
  const extrasTotal = item.extras.reduce((sum, extra) => sum + extraPriceModifiers[extra], 0)
  return (base + sizeExtra + milkExtra + extrasTotal) * item.quantity
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`
}
