"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type UseScrollOptions } from "motion/react"

type Range = [number, number]

interface ParallaxProps {
  children: React.ReactNode
  className?: string
  /** Vertical travel in px across the scroll range. */
  y?: Range
  scale?: Range
  opacity?: Range
  /** Scroll window, same format as motion's useScroll offset. */
  offset?: UseScrollOptions["offset"]
}

/** Ties a transform to the element's own scroll position. Static when the visitor prefers reduced motion. */
export function Parallax({ children, className, y = [0, 0], scale = [1, 1], opacity = [1, 1], offset = ["start end", "end start"] }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const ty = useTransform(scrollYProgress, [0, 1], y)
  const s = useTransform(scrollYProgress, [0, 1], scale)
  const o = useTransform(scrollYProgress, [0, 1], opacity)

  return (
    <motion.div ref={ref} className={className} style={reduceMotion ? undefined : { y: ty, scale: s, opacity: o }}>
      {children}
    </motion.div>
  )
}
