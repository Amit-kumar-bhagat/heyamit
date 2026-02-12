"use client"

import { TextReveal, LineDraw, Reveal } from "./motion"

interface SectionHeadingProps {
  label: string
  title: string
}

export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-3 md:mb-16">
      <Reveal direction="left" distance={30} duration={0.5}>
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-primary">
          {label}
        </span>
      </Reveal>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        <TextReveal text={title} delay={0.1} />
      </h2>
      <LineDraw className="h-px w-16 bg-primary/30" />
    </div>
  )
}
