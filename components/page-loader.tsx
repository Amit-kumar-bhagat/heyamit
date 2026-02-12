"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function PageLoader() {
  const [loading, setLoading] = useState(true)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setLoading(false), 400)
          return 100
        }
        return prev + 2
      })
    }, 25)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="mb-4 font-mono text-xs tracking-[0.4em] uppercase text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Portfolio Loading
          </motion.span>

          <div className="relative h-[2px] w-48 overflow-hidden rounded-full bg-border">
            <motion.div
              className="absolute inset-y-0 left-0 bg-primary"
              style={{ width: `${count}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          <motion.span
            className="mt-4 font-mono text-5xl font-bold tabular-nums text-foreground"
            key={count}
          >
            {count}
            <span className="text-primary">%</span>
          </motion.span>

          <motion.p
            className="mt-6 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Amit Kumar Bhagat
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
