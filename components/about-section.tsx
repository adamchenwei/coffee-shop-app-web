import { Coffee, Leaf, Clock } from "lucide-react"

const features = [
  {
    icon: Coffee,
    title: "Single Origin",
    description:
      "We source beans directly from farms in Ethiopia, Colombia, and Guatemala, ensuring quality at every step.",
  },
  {
    icon: Leaf,
    title: "Sustainably Sourced",
    description:
      "All our coffee is ethically traded and environmentally responsible, from farm to cup.",
  },
  {
    icon: Clock,
    title: "Freshly Roasted",
    description:
      "Small-batch roasted weekly to guarantee peak flavor in every cup you enjoy.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="mb-12 flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Our Commitment
          </p>
          <h2 className="max-w-lg font-serif text-4xl tracking-tight text-foreground md:text-5xl text-balance">
            Coffee with Purpose
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            We believe great coffee starts with great relationships. From the
            farmers who grow it to the baristas who serve it, every step is
            guided by care and craft.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
