"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Minus, Plus, Check } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import {
  type MenuItem,
  type Size,
  type MilkOption,
  type Extra,
  sizeLabels,
  sizePriceModifiers,
  milkLabels,
  extraLabels,
  extraPriceModifiers,
  calculateItemPrice,
  formatPrice,
} from "@/lib/menu-data"

interface CustomizeDrawerProps {
  item: MenuItem | null
  open: boolean
  onClose: () => void
}

export function CustomizeDrawer({ item, open, onClose }: CustomizeDrawerProps) {
  const { addItem } = useCart()
  const [size, setSize] = useState<Size>("medium")
  const [milk, setMilk] = useState<MilkOption>("whole")
  const [extras, setExtras] = useState<Extra[]>([])
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (open) {
      setSize("medium")
      setMilk("whole")
      setExtras([])
      setQuantity(1)
    }
  }, [open])

  if (!item) return null

  const toggleExtra = (extra: Extra) => {
    setExtras((prev) =>
      prev.includes(extra) ? prev.filter((e) => e !== extra) : [...prev, extra]
    )
  }

  const currentItem = {
    id: crypto.randomUUID(),
    menuItem: item,
    size,
    milk,
    extras,
    quantity,
  }

  const price = calculateItemPrice(currentItem)

  const handleAdd = () => {
    addItem(currentItem)
    onClose()
  }

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="pb-0">
          <div className="relative -mx-4 -mt-4 aspect-[16/10] overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 448px) 100vw, 448px"
            />
          </div>
          <SheetTitle className="font-serif text-2xl pt-2">{item.name}</SheetTitle>
          <SheetDescription>{item.description}</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 px-4 py-2">
          {/* Size */}
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-foreground">Size</legend>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(sizeLabels) as Size[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-xs font-medium transition-colors ${
                    size === s
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                  aria-pressed={size === s}
                >
                  <span className="text-sm font-semibold capitalize">{s}</span>
                  <span>{sizePriceModifiers[s] > 0 ? `+${formatPrice(sizePriceModifiers[s])}` : "Base"}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* Milk */}
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-foreground">Milk</legend>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(milkLabels) as MilkOption[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setMilk(m)}
                  className={`flex items-center gap-2 rounded-lg border p-3 text-xs font-medium transition-colors ${
                    milk === m
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                  aria-pressed={milk === m}
                >
                  {milk === m && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>{milkLabels[m].replace(/\s*\(.*\)/, "")}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* Extras */}
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-foreground">Extras</legend>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(extraLabels) as Extra[]).map((e) => (
                <button
                  key={e}
                  onClick={() => toggleExtra(e)}
                  className={`flex items-center gap-2 rounded-lg border p-3 text-xs font-medium transition-colors ${
                    extras.includes(e)
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40"
                  }`}
                  aria-pressed={extras.includes(e)}
                >
                  {extras.includes(e) && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>
                    {extraLabels[e].replace(/\s*\(.*\)/, "")}
                    <span className="ml-1 opacity-70">+{formatPrice(extraPriceModifiers[e])}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* Quantity */}
          <div>
            <p className="mb-3 text-sm font-semibold text-foreground">Quantity</p>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="min-w-[2ch] text-center text-lg font-semibold text-foreground">
                {quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <SheetFooter>
          <Button className="w-full gap-2 text-base" size="lg" onClick={handleAdd}>
            Add to Cart &middot; {formatPrice(price)}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
