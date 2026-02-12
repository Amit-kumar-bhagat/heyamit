"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Reveal, LineDraw, Parallax } from "./motion"
import { Briefcase, MapPin } from "lucide-react"

const experiences = [
  {
    title: "UI/UX Designer",
    company: "Webreinvent Technologies Pvt Ltd",
    location: "Gurugram, India",
    period: "Apr 2025 - Present",
    description:
      "Creating user-centered interfaces, building wireframes and prototypes, and collaborating with the team to improve usability and ensure smooth design-to-development delivery.",
    tags: ["Figma", "Prototyping", "UI Design", "User Research"],
  },
  {
    title: "UI/UX Designer Intern",
    company: "Collegepur",
    location: "Ghaziabad, India",
    period: "Feb 2025 - Apr 2025",
    description:
      "Created intuitive interface designs, ensured brand consistency, and collaborated with the team to deliver clean, user-friendly layouts for web platforms.",
    tags: ["Interface Design", "Brand Design", "Web Layouts"],
  },
]

export function Experience() {
  const lineRef = useRef<HTMLDivElement>(null)
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative py-16 sm:py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-px w-full max-w-6xl -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <Parallax speed={-0.15} className="pointer-events-none absolute left-[5%] bottom-[15%]">
        <div className="h-48 w-48 rounded-full bg-primary/[0.02] blur-[80px]" />
      </Parallax>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="02. Experience" title="Where I've worked" />

        <div className="relative">
          {/* Animated timeline line */}
          <div ref={lineRef} className="absolute left-[11px] top-0 hidden h-full w-px md:block">
            <motion.div
              className="h-full w-full bg-border"
              initial={{ scaleY: 0 }}
              animate={lineInView ? { scaleY: 1 } : undefined}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top" }}
            />
          </div>

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <Reveal
                key={index}
                direction="up"
                delay={index * 0.2}
                distance={50}
              >
                <div className="group relative flex gap-4 md:gap-8">
                  {/* Animated timeline dot */}
                  <div className="relative z-10 mt-1.5 hidden flex-shrink-0 md:block">
                    <motion.div
                      className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-border bg-background transition-colors group-hover:border-primary"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: 0.3 + index * 0.2,
                        type: "spring",
                        stiffness: 300,
                      }}
                    >
                      <motion.div
                        className="h-2 w-2 rounded-full bg-muted-foreground transition-colors group-hover:bg-primary"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.5,
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    className="flex-1 min-w-0 rounded-xl border border-border bg-card p-5 transition-all md:p-8"
                    whileHover={{
                      borderColor: "hsl(166 72% 52% / 0.2)",
                      boxShadow: "0 20px 60px -15px hsl(166 72% 52% / 0.08)",
                      y: -4,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                          {exp.title}
                        </h3>
                        <div className="mt-1 flex items-center gap-2">
                          <Briefcase className="h-3.5 w-3.5 text-primary" />
                          <span className="text-sm font-medium text-primary">
                            {exp.company}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-start gap-1 sm:items-end">
                        <span className="rounded-md bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground">
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="mb-4 leading-relaxed text-muted-foreground">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] tracking-wider text-primary"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.3,
                            delay: 0.4 + tagIndex * 0.06,
                          }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
