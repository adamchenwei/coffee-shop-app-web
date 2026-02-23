import { NextResponse } from "next/server"
import {
  menuItems,
  sizeLabels,
  sizePriceModifiers,
  milkLabels,
  milkPriceModifiers,
  extraLabels,
  extraPriceModifiers,
} from "@/lib/menu-data"

export async function GET() {
  return NextResponse.json({
    items: menuItems,
    options: {
      sizes: Object.entries(sizeLabels).map(([key, label]) => ({
        key,
        label,
        priceModifier: sizePriceModifiers[key as keyof typeof sizePriceModifiers],
      })),
      milks: Object.entries(milkLabels).map(([key, label]) => ({
        key,
        label,
        priceModifier: milkPriceModifiers[key as keyof typeof milkPriceModifiers],
      })),
      extras: Object.entries(extraLabels).map(([key, label]) => ({
        key,
        label,
        priceModifier: extraPriceModifiers[key as keyof typeof extraPriceModifiers],
      })),
    },
  })
}
