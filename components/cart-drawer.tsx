"use client"

import { useState } from "react"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, CheckCircle2, LogIn, Smartphone } from "lucide-react"
import { useUser, SignInButton } from "@clerk/nextjs"
import { useNativeBridge } from "@/hooks/use-native-bridge"
import { requestApplePay, sendToNative } from "@/lib/native-bridge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"
import {
  sizeLabels,
  milkLabels,
  extraLabels,
  calculateItemPrice,
  formatPrice,
} from "@/lib/menu-data"

interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart()
  const { isSignedIn } = useUser()
  const { isNative } = useNativeBridge()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCheckout = async () => {
    if (!isSignedIn) return

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            menuItemId: item.menuItem.id,
            name: item.menuItem.name,
            size: item.size,
            milk: item.milk,
            extras: item.extras,
            quantity: item.quantity,
            price: calculateItemPrice(item),
          })),
          total: totalPrice,
        }),
      })

      if (!res.ok) throw new Error("Order failed")

      // Notify RN wrapper that an order was placed
      const data = await res.json()
      if (isNative && data.orderId) {
        sendToNative({ type: "ORDER_PLACED", payload: { orderId: data.orderId, total: totalPrice } })
      }

      setOrderPlaced(true)
      setTimeout(() => {
        clearCart()
        setOrderPlaced(false)
        setIsSubmitting(false)
        onClose()
      }, 2500)
    } catch {
      setIsSubmitting(false)
    }
  }

  const handleApplePay = async () => {
    if (!isSignedIn) return
    setIsSubmitting(true)
    try {
      await requestApplePay({
        amount: totalPrice,
        currency: "USD",
        items: items.map((item) => ({
          name: item.menuItem.name,
          price: calculateItemPrice(item),
          quantity: item.quantity,
        })),
      })
      // Apple Pay succeeded — now place the order via API
      await handleCheckout()
    } catch {
      setIsSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl">Your Cart</SheetTitle>
          <SheetDescription>
            {items.length === 0
              ? "Your cart is empty. Browse our menu to get started."
              : `${items.length} item${items.length !== 1 ? "s" : ""} in your cart`}
          </SheetDescription>
        </SheetHeader>

        {orderPlaced ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-serif text-xl text-foreground">Order Placed!</h3>
            <p className="text-center text-sm text-muted-foreground">
              Your coffee is being prepared. We will have it ready shortly.
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Nothing here yet. Your perfect cup awaits!
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              <div className="flex flex-col gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 rounded-lg border border-border bg-card p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-semibold text-foreground">
                          {item.menuItem.name}
                        </h4>
                        <span className="text-sm font-semibold text-accent">
                          {formatPrice(calculateItemPrice(item))}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {sizeLabels[item.size].split(" ")[0]} &middot;{" "}
                        {milkLabels[item.milk].replace(/\s*\(.*\)/, "")}
                        {item.extras.length > 0 && (
                          <>
                            {" "}
                            &middot;{" "}
                            {item.extras
                              .map((e) => extraLabels[e].replace(/\s*\(.*\)/, ""))
                              .join(", ")}
                          </>
                        )}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:bg-secondary"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.5ch] text-center text-xs font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:bg-secondary"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto flex h-6 w-6 items-center justify-center rounded text-muted-foreground transition-colors hover:text-destructive"
                          aria-label={`Remove ${item.menuItem.name} from cart`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <SheetFooter className="flex flex-col gap-3 border-t border-border pt-4">
              <div className="flex items-center justify-between px-0">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-lg font-bold text-foreground">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <Separator />
              {isSignedIn ? (
                <div className="flex flex-col gap-2">
                  <Button
                    className="w-full text-base"
                    size="lg"
                    onClick={handleCheckout}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Placing Order..." : `Place Order \u00B7 ${formatPrice(totalPrice)}`}
                  </Button>
                  {isNative && (
                    <Button
                      variant="outline"
                      className="w-full gap-2 text-base"
                      size="lg"
                      onClick={handleApplePay}
                      disabled={isSubmitting}
                    >
                      <Smartphone className="h-4 w-4" />
                      Pay with Apple Pay
                    </Button>
                  )}
                </div>
              ) : (
                <SignInButton mode="modal">
                  <Button className="w-full gap-2 text-base" size="lg" data-testid="sign-in-to-order">
                    <LogIn className="h-4 w-4" />
                    Sign in to order
                  </Button>
                </SignInButton>
              )}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
