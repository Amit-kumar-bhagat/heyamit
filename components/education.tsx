"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Reveal, Parallax, staggerContainer, staggerItem } from "./motion"
import { GraduationCap, MapPin, Award } from "lucide-react"

const education = [
  {
    degree: "Master of Computer Application",
    institution: "Chandigarh University",
    location: "Mohali, Punjab, India",
    period: "Pursuing",
    description:
      "Currently strengthening technical and analytical skills in software development, advanced programming, and modern technologies to build scalable digital solutions.",
  },
  {
    degree: "Bachelor of Computer Application",
    institution: "Chaudhary Charan Singh University",
    location: "Greater Noida, India",
    period: "Aug 2019 - Sep 2022",
    description:
      "Completed BCA with a focus on IT and Computer Science, building a strong foundation in programming, web technologies, and software development principles.",
  },
]

const certifications = [
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Developed by Google, Offered through Coursera",
  },
  {
    title: "Accenture Digital Skills: User Experience",
    issuer: "Developed by Accenture, Offered through Future Learn Academy",
  },
]

export function Education() {
  return (
    <section id="education" className="relative py-16 sm:py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-px w-full max-w-6xl -translate-x-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />

      <Parallax speed={-0.1} className="pointer-events-none absolute left-[10%] top-[30%]">
        <div className="h-36 w-36 rounded-full bg-primary/[0.03] blur-[70px]" />
      </Parallax>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="04. Education" title="Academic background" />

        <div className="grid gap-8 sm:gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Education */}
          <motion.div
            className="flex flex-col gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
              >
                <motion.div
                  className="group rounded-xl border border-border bg-card p-5 sm:p-6"
                  whileHover={{
                    borderColor: "hsl(166 72% 52% / 0.2)",
                    boxShadow: "0 20px 50px -15px hsl(166 72% 52% / 0.08)",
                    y: -4,
                    transition: { duration: 0.3 },
                  }}
                >
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <motion.div
                        whileHover={{ rotate: 15, scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <GraduationCap className="h-4 w-4 text-primary" />
                      </motion.div>
                      <span className="rounded-md bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground">
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="mb-1 text-lg font-semibold text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mb-1 text-sm font-medium text-primary">
                    {edu.institution}
                  </p>
                  <p className="mb-3 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {edu.location}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Certifications */}
          <div>
            <Reveal direction="right" delay={0.1}>
              <h3 className="mb-6 font-mono text-xs tracking-[0.2em] uppercase text-primary">
                Licenses & Certifications
              </h3>
            </Reveal>
            <motion.div
              className="flex flex-col gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              {certifications.map((cert, index) => (
                <motion.div key={index} variants={staggerItem}>
                  <motion.div
                    className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 sm:gap-4 sm:p-6"
                    whileHover={{
                      borderColor: "hsl(166 72% 52% / 0.2)",
                      boxShadow: "0 15px 40px -10px hsl(166 72% 52% / 0.08)",
                      y: -3,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <motion.div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10"
                      whileHover={{
                        scale: 1.15,
                        backgroundColor: "hsl(166 72% 52% / 0.2)",
                        rotate: 5,
                        transition: { duration: 0.2 },
                      }}
                    >
                      <Award className="h-5 w-5 text-primary" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
