import { Coffee } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <Coffee className="h-5 w-5 text-primary" />
          <span className="font-serif text-lg text-foreground">Groundwork</span>
        </div>
        <nav className="flex gap-6" aria-label="Footer navigation">
          <a href="#menu" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Menu
          </a>
          <a href="#about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            About
          </a>
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Locations
          </a>
          <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Contact
          </a>
        </nav>
        <p className="text-xs text-muted-foreground">
          &copy; 2026 Groundwork Coffee. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
