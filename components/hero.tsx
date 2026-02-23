import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Specialty Coffee
          </p>
          <h1 className="font-serif text-5xl leading-tight tracking-tight text-foreground md:text-7xl text-balance">
            Best Served Often
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Every cup is a craft. We source the finest single-origin beans and roast them in small batches to bring out their unique character.
          </p>
          <div className="flex gap-3 pt-2">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Order Now
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Our Story
            </a>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-2xl lg:aspect-[4/5]">
          <Image
            src="/images/hero-coffee.jpg"
            alt="A freshly brewed specialty coffee on a warm surface"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
