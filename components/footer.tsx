"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Reveal, Magnetic } from "./motion"

const links = [
  { label: "Email", href: "mailto:amitkumarrawstar801@gmail.com" },
  { label: "Phone", href: "tel:+918812091429" },
]

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
        <Reveal direction="up" distance={20}>
          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="font-mono text-sm font-bold tracking-wider text-primary">
              Amit Kumar Bhagat
            </span>
            <span className="text-xs text-muted-foreground">
              Designed & Built with care
            </span>
          </div>
        </Reveal>

        <Reveal direction="up" distance={20} delay={0.1}>
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <Magnetic key={link.label} strength={0.2}>
                <a
                  href={link.href}
                  className="group flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            ))}
          </div>
        </Reveal>

        <Reveal direction="up" distance={20} delay={0.2}>
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex flex-col items-center gap-1 font-mono text-xs text-muted-foreground/50 transition-colors hover:text-primary"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              &uarr;
            </motion.span>
            Back to top
          </motion.button>
        </Reveal>
      </div>
    </footer>
  )
}
