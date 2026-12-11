"use client"

import { useEffect, useRef, useState } from "react"
import createGlobe, { type Arc, type Marker } from "cobe"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/portfolio/section-heading"
import { Reveal } from "@/components/ui/reveal"
import { countryLabels, stateLabels } from "@/lib/clients"

type Place = { id: string; label: string; location: [number, number]; detail?: string; side?: "top" | "left" | "bottom" }

/** Where the work starts: interior of São Paulo. */
const ORIGIN: [number, number] = [-20.8, -49.4]

const STATES: Record<string, [number, number]> = {
  SP: [-23.55, -46.63],
  MS: [-20.44, -54.65],
  PA: [-1.46, -48.5],
  RJ: [-22.91, -43.17],
  PR: [-25.43, -49.27],
  MT: [-15.6, -56.1],
  PI: [-5.09, -42.8],
  CE: [-3.72, -38.54],
  MA: [-2.53, -44.3],
}

const PLACES: Place[] = [
  { id: "brasil", label: countryLabels.Brazil, location: [-14.2, -51.9], detail: `${Object.keys(stateLabels).length} estados` },
  { id: "portugal", label: countryLabels.Portugal, location: [38.72, -9.14], side: "left" },
  { id: "espanha", label: countryLabels.Spain, location: [40.42, -3.7], side: "bottom" },
  { id: "reino-unido", label: countryLabels["United Kingdom"], location: [51.51, -0.13] },
  { id: "georgia", label: countryLabels.Georgia, location: [41.72, 44.79] },
]

const INTERNATIONAL = PLACES.filter((place) => place.id !== "brasil")

/** cobe angles that bring a latitude/longitude to the centre of the view. */
const toAngles = ([lat, lon]: [number, number]): [number, number] => [Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180 * 0.8]

const TAU = Math.PI * 2
/** Shortest signed turn from a to b. */
const turn = (a: number, b: number) => ((((b - a) % TAU) + TAU + Math.PI) % TAU) - Math.PI

const palette = (dark: boolean) =>
  dark
    ? { dark: 1, baseColor: [0.32, 0.17, 0.28] as [number, number, number], markerColor: [1, 0.72, 0.9] as [number, number, number], glowColor: [0.32, 0.12, 0.27] as [number, number, number], arcColor: [0.95, 0.6, 0.85] as [number, number, number], mapBrightness: 5 }
    : { dark: 0, baseColor: [1, 0.96, 0.98] as [number, number, number], markerColor: [0.61, 0.18, 0.46] as [number, number, number], glowColor: [0.95, 0.9, 0.93] as [number, number, number], arcColor: [0.61, 0.18, 0.46] as [number, number, number], mapBrightness: 7 }

function buildMarkers(focus: string | null): Marker[] {
  const states = Object.entries(STATES).map(([uf, location]) => ({
    id: `uf-${uf}`,
    location,
    size: focus === "brasil" ? 0.035 : 0.022,
  }))
  const countries = INTERNATIONAL.map((place) => ({ id: place.id, location: place.location, size: focus === place.id ? 0.075 : 0.045 }))
  // The Brazil label hangs off an invisible marker in the middle of the country.
  return [...states, ...countries, { id: "brasil", location: PLACES[0].location, size: 0 }]
}

function buildArcs(progress: number): Arc[] {
  const targets = [...INTERNATIONAL.map((place) => place.location), ...Object.values(STATES)]
  return targets.map((to, index) => ({ from: ORIGIN, to, progress: Math.min(Math.max(progress * 1.6 - index * 0.06, 0), 1) }))
}

export function ClientsGlobe() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [focus, setFocus] = useState<string | null>(null)
  const focusRef = useRef(focus)
  focusRef.current = focus
  const markersDirty = useRef(true)

  useEffect(() => {
    markersDirty.current = true
  }, [focus])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let size = canvas.offsetWidth
    let isDark = document.documentElement.classList.contains("dark")
    const [startPhi, startTheta] = toAngles([10, -20])
    const view = { phi: startPhi, theta: startTheta, targetPhi: startPhi, targetTheta: startTheta }
    const drag = { active: false, id: 0, x: 0, y: 0, vx: 0 }
    let arcProgress = reduce ? 1 : 0
    let visible = false
    let raf = 0
    let last = performance.now()
    let idleSince = 0

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: view.phi,
      theta: view.theta,
      diffuse: 1.15,
      mapSamples: 20000,
      mapBaseBrightness: 0.02,
      markers: buildMarkers(null),
      arcs: buildArcs(arcProgress),
      arcWidth: 0.6,
      arcHeight: 0.28,
      markerElevation: 0.01,
      opacity: 0.95,
      ...palette(isDark),
    })
    markersDirty.current = false

    const frame = (now: number) => {
      const dt = Math.min(now - last, 48) / 16.67
      last = now

      const target = focusRef.current ? PLACES.find((p) => p.id === focusRef.current) : null
      if (target) {
        const [p, t] = toAngles(target.location)
        view.targetPhi = view.phi + turn(view.phi, p)
        view.targetTheta = t
      } else if (!drag.active && !reduce) {
        // Slow spin when idle, plus whatever momentum a fling left behind.
        drag.vx *= Math.pow(0.94, dt)
        view.targetPhi += (now - idleSince > 1200 ? 0.0028 : 0) * dt + drag.vx * dt
        view.targetTheta += (toAngles([10, 0])[1] - view.targetTheta) * 0.02 * dt
      }

      const ease = reduce ? 1 : 1 - Math.pow(0.9, dt)
      view.phi += (view.targetPhi - view.phi) * ease
      view.theta += (view.targetTheta - view.theta) * ease
      if (arcProgress < 1) arcProgress = Math.min(1, arcProgress + 0.006 * dt)

      const patch: Parameters<typeof globe.update>[0] = { phi: view.phi, theta: view.theta }
      if (arcProgress < 1 || markersDirty.current) patch.arcs = buildArcs(arcProgress)
      if (markersDirty.current) {
        patch.markers = buildMarkers(focusRef.current)
        markersDirty.current = false
      }
      globe.update(patch)
      raf = visible ? requestAnimationFrame(frame) : 0
    }

    const play = () => {
      if (raf || !visible || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    // Only spin while the globe is on screen and the tab is visible.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
    }, { rootMargin: "120px" })
    io.observe(wrap)
    const onVisibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0 } else play() }
    document.addEventListener("visibilitychange", onVisibility)

    const ro = new ResizeObserver(() => {
      size = canvas.offsetWidth
      globe.update({ width: size * dpr, height: size * dpr })
    })
    ro.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      const next = document.documentElement.classList.contains("dark")
      if (next === isDark) return
      isDark = next
      globe.update(palette(isDark))
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    // Drag to spin. Grabbing the globe releases any country focus.
    const onDown = (event: PointerEvent) => {
      drag.active = true
      drag.id = event.pointerId
      drag.x = event.clientX
      drag.y = event.clientY
      drag.vx = 0
      canvas.setPointerCapture(event.pointerId)
      canvas.style.cursor = "grabbing"
      if (focusRef.current) setFocus(null)
    }
    const onMove = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.id) return
      const dx = (event.clientX - drag.x) / size
      const dy = (event.clientY - drag.y) / size
      drag.x = event.clientX
      drag.y = event.clientY
      view.targetPhi += dx * Math.PI
      view.targetTheta = Math.min(Math.max(view.targetTheta + dy * Math.PI * 0.6, -0.9), 0.9)
      drag.vx = (dx * Math.PI) / 4
    }
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return
      drag.active = false
      idleSince = performance.now()
      canvas.style.cursor = "grab"
    }
    canvas.addEventListener("pointerdown", onDown)
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerup", onUp)
    canvas.addEventListener("pointercancel", onUp)

    requestAnimationFrame(() => { canvas.style.opacity = "1" })

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      themeObserver.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerup", onUp)
      canvas.removeEventListener("pointercancel", onUp)
      globe.destroy()
    }
  }, [])

  return (
    <section id="clientes" className="overflow-hidden py-24 sm:py-32">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading
            index="04"
            label="Clientes"
            title={<>Clientes pelo <span className="accent-serif text-secondary">mundo</span></>}
            className="mb-8 sm:mb-10 lg:grid-cols-1"
          />
          <Reveal>
            <p className="mb-8 max-w-md text-base leading-7 text-muted-foreground">
              Atendimento 100% remoto, com a mesma proximidade de um projeto local. Escolha um lugar ou gire o globo.
            </p>
            <dl className="mb-8 flex gap-10">
              <div className="flex flex-col">
                <dt className="order-2 text-xs text-muted-foreground">países</dt>
                <dd className="font-serif text-4xl font-semibold tracking-[-0.03em]">{Object.keys(countryLabels).length}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="order-2 text-xs text-muted-foreground">estados no Brasil</dt>
                <dd className="font-serif text-4xl font-semibold tracking-[-0.03em]">{Object.keys(stateLabels).length}</dd>
              </div>
            </dl>
            <ul className="flex flex-wrap gap-2" aria-label="Lugares atendidos">
              {PLACES.map((place) => (
                <li key={place.id}>
                  <button
                    type="button"
                    aria-pressed={focus === place.id}
                    onClick={() => setFocus((current) => (current === place.id ? null : place.id))}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                      focus === place.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"
                    )}
                  >
                    {place.label}
                    {place.detail && <span className={cn("ml-1.5 text-xs", focus === place.id ? "opacity-75" : "text-muted-foreground")}>· {place.detail}</span>}
                  </button>
                </li>
              ))}
            </ul>
            <p className={cn("mt-5 max-w-md text-sm leading-6 text-muted-foreground transition-opacity duration-300", focus === "brasil" ? "opacity-100" : "opacity-0")} aria-hidden={focus !== "brasil"}>
              {Object.values(stateLabels).join(" · ")}
            </p>
          </Reveal>
        </div>

        <div ref={wrapRef} className="globe-wrap relative mx-auto aspect-square w-full max-w-[38rem]">
          <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-secondary/10 blur-3xl" />
          <canvas
            ref={canvasRef}
            aria-label="Globo com os países e estados onde tenho clientes"
            role="img"
            className="relative size-full cursor-grab touch-pan-y opacity-0 transition-opacity duration-1000"
          />
          {PLACES.map((place) => (
            <span
              key={place.id}
              aria-hidden="true"
              data-focus={focus === place.id}
              data-side={place.side ?? "top"}
              className="globe-label"
              style={{ positionAnchor: `--cobe-${place.id}`, opacity: `var(--cobe-visible-${place.id}, 0)` } as React.CSSProperties}
            >
              {place.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
