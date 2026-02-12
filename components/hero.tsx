"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ArrowDown, Mail, Phone } from "lucide-react"
import { Magnetic } from "./motion"

export function Hero() {
  const cursorRef = useRef<HTMLSpanElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 1800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const texts = [
      "UI/UX Designer",
      "Front-End Developer",
      "Problem Solver",
      "Creative Thinker",
    ]
    let textIndex = 0
    let charIndex = 0
    let isDeleting = false

    function type() {
      const current = texts[textIndex]
      if (cursorRef.current) {
        cursorRef.current.textContent = isDeleting
          ? current.substring(0, charIndex--)
          : current.substring(0, charIndex++)

        if (!isDeleting && charIndex > current.length) {
          setTimeout(() => {
            isDeleting = true
            type()
          }, 2000)
          return
        }
        if (isDeleting && charIndex < 0) {
          isDeleting = false
          textIndex = (textIndex + 1) % texts.length
          setTimeout(type, 500)
          return
        }
      }
      setTimeout(type, isDeleting ? 40 : 80)
    }

    type()
  }, [])

  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Animated grid background */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 0.03 } : undefined}
        transition={{ duration: 2 }}
        style={{
          backgroundImage:
            "linear-gradient(hsl(210 20% 90%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 20% 90%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient glow with pulsing animation */}
      <motion.div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating design elements - hidden on small screens to avoid overflow */}
      <motion.div
        className="pointer-events-none absolute left-[10%] top-[20%] hidden h-32 w-32 rounded-full border border-primary/10 sm:block"
        animate={{ y: [0, -20, 0], rotate: [0, 90, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-[15%] bottom-[25%] hidden h-20 w-20 border border-primary/10 sm:block"
        animate={{ y: [0, 15, 0], rotate: [0, -45, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-[8%] top-[35%] hidden h-3 w-3 rounded-full bg-primary/20 sm:block"
        animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-32">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-6">
            {/* Hello label */}
            <motion.p
              className="font-mono text-xs tracking-[0.3em] uppercase text-primary"
              initial={{ opacity: 0, x: -30 }}
              animate={mounted ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.1, ease }}
            >
              Hello, I&apos;m
            </motion.p>

            {/* Name with staggered letter reveal */}
            <div className="overflow-hidden">
              <motion.h1
                className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-7xl"
                initial={{ y: "100%", opacity: 0 }}
                animate={mounted ? { y: "0%", opacity: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.2, ease }}
              >
                Amit Kumar
              </motion.h1>
            </div>
            <div className="-mt-4 overflow-hidden">
              <motion.h1
                className="text-balance text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl md:text-7xl"
                initial={{ y: "100%", opacity: 0 }}
                animate={mounted ? { y: "0%", opacity: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.35, ease }}
              >
                Bhagat
              </motion.h1>
            </div>

            {/* Typing effect */}
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6, delay: 0.6, ease }}
            >
              <motion.span
                className="inline-block h-px w-8 bg-primary/50"
                initial={{ scaleX: 0 }}
                animate={mounted ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.7, ease }}
                style={{ transformOrigin: "left" }}
              />
              <span
                ref={cursorRef}
                className="font-mono text-lg text-muted-foreground md:text-xl"
              />
              <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-primary" />
            </motion.div>

            {/* Description */}
            <motion.p
              className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.55, ease }}
            >
              A UI/UX Designer with 1.5+ years of hands-on experience in designing
              intuitive, user-centric digital products and developing responsive
              front-end interfaces. Passionate about solving real user problems
              through thoughtful UX, clean UI, and scalable front-end engineering.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.7, ease }}
            >
              <Magnetic strength={0.15}>
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-primary px-6 py-3 font-mono text-xs font-bold tracking-wider uppercase text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/25"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get in Touch
                    <Mail className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-accent/20 transition-transform duration-500 group-hover:translate-x-0" />
                </a>
              </Magnetic>
              <Magnetic strength={0.15}>
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg border border-border px-6 py-3 font-mono text-xs font-bold tracking-wider uppercase text-foreground transition-all hover:border-primary/50 hover:text-primary"
                >
                  View Projects
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                </a>
              </Magnetic>
            </motion.div>

            {/* Contact info */}
            <motion.div
              className="flex flex-col gap-3 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6, delay: 0.85, ease }}
            >
              <a
                href="mailto:amitkumarrawstar801@gmail.com"
                className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground transition-colors hover:text-primary sm:text-xs"
              >
                <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="truncate">amitkumarrawstar801@gmail.com</span>
              </a>
              <a
                href="tel:+918812091429"
                className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground transition-colors hover:text-primary sm:text-xs"
              >
                <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                +91 8812091429
              </a>
            </motion.div>
          </div>

          {/* Right side status */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={mounted ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.5, ease }}
          >
            <div className="flex flex-col items-end gap-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  Available for work
                </span>
              </div>
              <div className="mt-4 flex flex-col items-end gap-1 text-right font-mono text-[10px] tracking-wider text-muted-foreground/50">
                <span>Based in India</span>
                <span>Gurugram, Haryana</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          animate={mounted ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 1.2, ease }}
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground/50 transition-colors hover:text-primary"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
              Scroll
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
