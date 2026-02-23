"use client"

import { useState } from "react"
import { menuItems, type MenuItem } from "@/lib/menu-data"
import { MenuCard } from "./menu-card"
import { CustomizeDrawer } from "./customize-drawer"

const categories = [
  { key: "all", label: "All" },
  { key: "espresso", label: "Espresso" },
  { key: "specialty", label: "Specialty" },
  { key: "cold", label: "Cold" },
  { key: "non-coffee", label: "Non-Coffee" },
] as const

type CategoryKey = (typeof categories)[number]["key"]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all")
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
      <div className="mb-10 flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Our Menu
        </p>
        <h2 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl text-balance">
          Crafted for You
        </h2>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter menu by category">
        {categories.map((cat) => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={activeCategory === cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat.key
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <MenuCard key={item.id} item={item} onSelect={setSelectedItem} />
        ))}
      </div>

      {/* Customize Drawer */}
      <CustomizeDrawer
        item={selectedItem}
        open={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  )
}
