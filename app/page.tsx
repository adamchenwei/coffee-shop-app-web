"use client"

import { useState } from "react"
import { CartProvider } from "@/lib/cart-context"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { MenuSection } from "@/components/menu-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { CartDrawer } from "@/components/cart-drawer"

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <Header onCartOpen={() => setCartOpen(true)} />
        <main className="flex-1">
          <Hero />
          <MenuSection />
          <AboutSection />
        </main>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  )
}
