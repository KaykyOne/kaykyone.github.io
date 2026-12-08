"use client"

import { useEffect, useRef } from "react"

const INTERACTIVE = "a, button, summary, label, input, textarea, select, [role='button'], [role='tab']"

/** Glow that trails the mouse. Styling lives in globals.css (.cursor-aura); this only feeds it the position. */
export function CursorAura() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let targetX = 0
    let targetY = 0
    let x = 0
    let y = 0
    let frame = 0
    let placed = false

    const tick = () => {
      const ease = reduceMotion.matches ? 1 : 0.16
      x += (targetX - x) * ease
      y += (targetY - y) * ease
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      // Stop the loop once the glow has caught up; the next move restarts it.
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2 ? requestAnimationFrame(tick) : 0
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      targetX = event.clientX
      targetY = event.clientY
      if (!placed) {
        placed = true
        x = targetX
        y = targetY
      }
      el.dataset.visible = "true"
      const target = event.target instanceof Element ? event.target : null
      el.dataset.active = String(target?.closest(INTERACTIVE) != null)
      // The plum stage needs a lighter glow than paper does.
      el.dataset.surface = target?.closest(".hero-surface") ? "plum" : "paper"
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onDown = () => { el.dataset.pressed = "true" }
    const onUp = () => { el.dataset.pressed = "false" }
    const onLeave = () => { el.dataset.visible = "false" }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    window.addEventListener("blur", onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("blur", onLeave)
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className="cursor-aura" />
}
