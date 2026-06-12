"use client"

import { ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
        <p className="text-muted-foreground text-sm mb-4 md:mb-0">
          © 2026 Akash A. All Rights Reserved.
        </p>
        
        <button 
          onClick={scrollToTop}
          className="flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-primary dark:hover:text-accent transition-colors"
          aria-label="Back to top"
        >
          Back to top
          <span className="bg-primary/10 dark:bg-accent/10 p-2 rounded-full">
            <ArrowUp size={16} />
          </span>
        </button>
      </div>
    </footer>
  )
}
