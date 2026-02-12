"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Reveal, Parallax } from "./motion"
import { ArrowUpRight, Calendar, Tag } from "lucide-react"

const projects = [
  {
    title: "Learn X - E-Learning Platform",
    date: "Dec 2024",
    role: "UI/UX Designer Generalist",
    category: "Education",
    description:
      "Designed a comprehensive e-learning platform focused on delivering an intuitive and engaging learning experience. Created user flows, wireframes, and high-fidelity prototypes in Figma to ensure seamless navigation and content discovery.",
    tags: ["Figma", "UX Research", "Wireframing", "Prototyping", "Education Tech"],
    accent: "166 72% 52%",
  },
  {
    title: "Theater Treats - Snack Ordering App",
    date: "Feb 2025",
    role: "UI/UX Designer Generalist",
    category: "Food & Restaurant",
    description:
      "Designed a mobile snack ordering application for movie theaters. Focused on creating a fast, delightful ordering experience with minimal friction so users can order treats without missing the movie.",
    tags: ["Mobile Design", "UX Design", "Food Tech", "User Testing", "Figma"],
    accent: "30 80% 55%",
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative py-16 sm:py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-px w-full max-w-6xl -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <Parallax speed={0.15} className="pointer-events-none absolute right-[8%] top-[20%]">
        <div className="h-60 w-60 rounded-full bg-primary/[0.02] blur-[100px]" />
      </Parallax>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="03. Projects" title="Selected work" />

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number]
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const inView = useInView(cardRef, { once: true, margin: "-80px" })
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4])
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.95, 1])

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX, scale, perspective: 1000 }}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="group relative overflow-hidden rounded-2xl border border-border bg-card"
        whileHover={{
          borderColor: `hsl(${project.accent} / 0.35)`,
          boxShadow: `0 25px 60px -12px hsl(${project.accent} / 0.12)`,
          y: -8,
          transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        }}
      >
        {/* Top gradient accent with animation */}
        <motion.div
          className="h-1.5 w-full"
          style={{
            background: `linear-gradient(to right, hsl(${project.accent} / 0.4), hsl(${project.accent} / 0.1))`,
          }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{
            duration: 1,
            delay: 0.3 + index * 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ scaleX: 1.02 }}
        />

        {/* Hover glow */}
        <motion.div
          className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-xl transition-opacity group-hover:opacity-100"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(${project.accent} / 0.04), transparent 40%)`,
          }}
        />

        <div className="flex flex-col gap-4 p-5 sm:p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <Reveal direction="left" distance={20} delay={0.2 + index * 0.1}>
              <div className="flex items-center gap-2">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono text-[10px] tracking-wider uppercase text-primary">
                  {project.category}
                </span>
              </div>
            </Reveal>
            <Reveal direction="right" distance={20} delay={0.2 + index * 0.1}>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {project.date}
              </div>
            </Reveal>
          </div>

          <motion.h3
            className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary sm:text-xl md:text-2xl"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.5, delay: 0.35 + index * 0.1 }}
          >
            {project.title}
          </motion.h3>

          <p className="text-sm text-muted-foreground">{project.role}</p>

          <p className="leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag, tagIndex) => (
              <motion.span
                key={tag}
                className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] tracking-wider text-primary"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: 0.4 + tagIndex * 0.05,
                }}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "hsl(166 72% 52% / 0.2)",
                  transition: { duration: 0.15 },
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.div
            className="mt-auto pt-4"
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary">
              View Case Study
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
