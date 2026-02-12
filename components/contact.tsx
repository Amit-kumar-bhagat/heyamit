"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Reveal, Magnetic, Parallax } from "./motion"
import { Mail, Phone, ArrowUpRight } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="relative py-16 sm:py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-px w-full max-w-6xl -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <Parallax speed={0.2} className="pointer-events-none absolute right-[10%] bottom-[20%]">
        <div className="h-52 w-52 rounded-full bg-primary/[0.03] blur-[90px]" />
      </Parallax>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="05. Contact" title="Let's work together" />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <Reveal direction="up" delay={0}>
              <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
                If you would like to discuss a project or just say hi, I{"'"}m
                always down to chat. Whether you have a question or just want to
                connect, feel free to reach out.
              </p>
            </Reveal>

            <div className="flex flex-col gap-4 pt-4">
              <Reveal direction="left" delay={0.1}>
                <a
                  href="mailto:amitkumarrawstar801@gmail.com"
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all sm:gap-4 sm:p-5"
                >
                  <motion.div
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20 sm:h-12 sm:w-12"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Mail className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </motion.div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground sm:text-xs">
                      Email
                    </p>
                    <p className="truncate text-xs font-medium text-foreground sm:text-sm">
                      amitkumarrawstar801@gmail.com
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Reveal>

              <Reveal direction="left" delay={0.2}>
                <a
                  href="tel:+918812091429"
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all sm:gap-4 sm:p-5"
                >
                  <motion.div
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20 sm:h-12 sm:w-12"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Phone className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </motion.div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] tracking-wider uppercase text-muted-foreground sm:text-xs">
                      Phone
                    </p>
                    <p className="text-xs font-medium text-foreground sm:text-sm">
                      +91 8812091429
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* CTA Card */}
          <Reveal direction="up" delay={0.15} scale>
            <motion.div
              className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center sm:p-8 md:p-12"
              whileHover={{
                borderColor: "hsl(166 72% 52% / 0.25)",
                boxShadow: "0 30px 80px -20px hsl(166 72% 52% / 0.12)",
                transition: { duration: 0.4 },
              }}
            >
              <motion.div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"
                animate={{
                  scale: [1, 1.08, 1],
                  boxShadow: [
                    "0 0 0 0 hsl(166 72% 52% / 0)",
                    "0 0 0 12px hsl(166 72% 52% / 0.08)",
                    "0 0 0 0 hsl(166 72% 52% / 0)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Mail className="h-7 w-7 text-primary" />
              </motion.div>
              <h3 className="mb-3 text-2xl font-bold text-foreground">
                Say Hello!
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                I{"'"}m currently available for freelance work and full-time
                positions. Let{"'"}s create something amazing together.
              </p>
              <Magnetic strength={0.2}>
                <a
                  href="mailto:amitkumarrawstar801@gmail.com"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-primary px-8 py-3 font-mono text-xs font-bold tracking-wider uppercase text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/25"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Send a Message
                    <Mail className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-accent/20 transition-transform duration-500 group-hover:translate-x-0" />
                </a>
              </Magnetic>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
