"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Reveal, Parallax } from "./motion"
import { CountingAnimation } from "./counting-animation"

const skills = [
  {
    category: "Design",
    items: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research"],
  },
  {
    category: "Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    category: "Tools & Tech",
    items: ["MongoDB", "Git", "Responsive Design", "Design Systems"],
  },
]

const stats = [
  { value: "1.5+", label: "Years Experience" },
  { value: "10+", label: "Projects Delivered" },
  { value: "2", label: "Certifications" },
]

export function About() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, margin: "-80px" })

  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-32">
      {/* Floating accent */}
      <Parallax speed={0.2} className="pointer-events-none absolute right-[5%] top-[10%]">
        <div className="h-40 w-40 rounded-full bg-primary/[0.03] blur-[60px]" />
      </Parallax>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="01. About" title="Get to know me" />

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="flex flex-col gap-6">
            <Reveal direction="up" delay={0}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                I bring a strong academic foundation with a BCA (IT & CS) and am
                currently pursuing an MCA from Chandigarh University, strengthening
                both my design and technical mindset.
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Along with completing the{" "}
                <span className="font-medium text-foreground">
                  Google UX Design Professional Certificate
                </span>{" "}
                and{" "}
                <span className="font-medium text-foreground">
                  {"Accenture's UX certification"}
                </span>
                , I{"'"}ve built expertise across design and development tools,
                bridging the gap between design and code.
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.2}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                I{"'"}m passionate about solving real user problems through
                thoughtful UX, clean UI, and scalable front-end engineering.
              </p>
            </Reveal>

            {/* Animated stats */}
            <div ref={statsRef} className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card p-3 text-center sm:p-4"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={
                    statsInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : undefined
                  }
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: "hsl(166 72% 52% / 0.3)",
                    transition: { duration: 0.2 },
                  }}
                >
                  <motion.span
                    className="block text-xl font-bold text-primary sm:text-2xl md:text-3xl"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={statsInView ? { opacity: 1, scale: 1 } : undefined}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <CountingAnimation value={parseFloat(stat.value)} delay={i * 0.12} inView={statsInView} />{stat.value.includes("+") && "+"}
                  </motion.span>
                  <span className="mt-1 block font-mono text-[10px] tracking-wider uppercase text-muted-foreground">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {skills.map((group, groupIndex) => (
              <Reveal
                key={group.category}
                direction="right"
                delay={groupIndex * 0.15}
              >
                <div>
                  <h3 className="mb-3 font-mono text-xs tracking-[0.2em] uppercase text-primary">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        className="rounded-md border border-border bg-secondary px-3 py-1.5 font-mono text-xs text-secondary-foreground"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                          duration: 0.4,
                          delay: groupIndex * 0.1 + skillIndex * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{
                          scale: 1.08,
                          borderColor: "hsl(166 72% 52% / 0.4)",
                          color: "hsl(166 72% 52%)",
                          transition: { duration: 0.2 },
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
