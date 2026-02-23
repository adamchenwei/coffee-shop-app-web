"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { type MenuItem, formatPrice } from "@/lib/menu-data"

interface MenuCardProps {
  item: MenuItem
  onSelect: (item: MenuItem) => void
}

export function MenuCard({ item, onSelect }: MenuCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-xl text-foreground">{item.name}</h3>
          <span className="shrink-0 text-sm font-semibold text-accent">
            {formatPrice(item.basePrice)}
          </span>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        <Button
          className="mt-3 w-full gap-2"
          onClick={() => onSelect(item)}
          aria-label={`Customize and add ${item.name} to cart`}
        >
          <Plus className="h-4 w-4" />
          Customize
        </Button>
      </div>
    </article>
  )
}
