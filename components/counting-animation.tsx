import { animate, useMotionValue } from "framer-motion"
import { useEffect, useRef } from "react"

interface CountingAnimationProps {
  value: number
  duration?: number
  delay?: number
  inView: boolean
}

export function CountingAnimation({ value, duration = 1.5, delay = 0, inView }: CountingAnimationProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)

  useEffect(() => {
    if (inView) {
      motionValue.set(0)
      const controls = animate(motionValue, value, {
        duration,
        delay,
        onUpdate: (latest) => {
          if (ref.current) {
            if (Number.isInteger(value)) {
              ref.current.textContent = Math.round(latest).toString()
            } else {
              ref.current.textContent = latest.toFixed(1)
            }
          }
        },
      })
      return controls.stop
    }
  }, [inView, motionValue, value, duration, delay])

  return <span ref={ref} />
}