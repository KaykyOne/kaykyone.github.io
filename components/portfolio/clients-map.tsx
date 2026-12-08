"use client"

import { useState } from "react"
import { ComposableMap, Geographies, Geography } from "react-simple-maps"
import { cn } from "@/lib/utils"
import worldGeo from "@/lib/geo/world-countries-110m.json"
import brazilGeo from "@/lib/geo/brazil-states-topo.json"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/portfolio/section-heading"
import { countryLabels, stateLabels } from "@/lib/clients"

type MapView = "world" | "brazil"

const geographyStyle = (isActive: boolean) => ({
  default: {
    fill: isActive ? "var(--primary)" : "var(--map-inactive)",
    stroke: "var(--map-stroke)",
    strokeWidth: 0.5,
    outline: "none",
  },
  hover: {
    fill: isActive ? "var(--secondary)" : "var(--map-inactive)",
    stroke: "var(--map-stroke)",
    strokeWidth: 0.5,
    outline: "none",
  },
  pressed: {
    fill: "var(--secondary)",
    stroke: "var(--map-stroke)",
    strokeWidth: 0.5,
    outline: "none",
  },
})

export function ClientsMap() {
  const [view, setView] = useState<MapView>("world")
  const [hovered, setHovered] = useState<string | null>(null)

  const legend = view === "world" ? Object.values(countryLabels) : Object.values(stateLabels)

  return (
    <section id="clientes" className="py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          index="07"
          label="Atendimento remoto"
          title={<>Clientes pelo <span className="accent-serif text-secondary">mundo</span></>}
          description="Atendo clientes remotamente em diferentes países e estados, entregando o mesmo nível de qualidade e proximidade de um projeto local."
          aside={
            <dl className="flex gap-10">
              <div className="flex flex-col">
                <dt className="order-2 text-xs text-muted-foreground">Países atendidos</dt>
                <dd className="font-serif text-4xl font-semibold tracking-[-0.03em] text-primary">
                  {String(Object.keys(countryLabels).length).padStart(2, "0")}
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="order-2 text-xs text-muted-foreground">Estados no Brasil</dt>
                <dd className="font-serif text-4xl font-semibold tracking-[-0.03em] text-primary">
                  {String(Object.keys(stateLabels).length).padStart(2, "0")}
                </dd>
              </div>
            </dl>
          }
        />

        <Reveal className="brutal-panel grid overflow-hidden rounded-4xl lg:grid-cols-[320px_1fr]">
          <div className="flex flex-col gap-8 border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div role="group" aria-label="Região do mapa" className="flex gap-1 rounded-full bg-muted p-1">
              {(["world", "brazil"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={view === key}
                  onClick={() => {
                    setView(key)
                    setHovered(null)
                  }}
                  className={cn("tab-pill flex-1 text-center", view === key ? "tab-pill-active" : "tab-pill-idle")}
                >
                  {key === "world" ? "Mundo" : "Brasil"}
                </button>
              ))}
            </div>

            <div>
              <p className="eyebrow mb-4 text-muted-foreground">
                {view === "world" ? "Países atendidos" : "Estados atendidos"}
              </p>
              <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-border">
                {legend.map((name) => (
                  <li
                    key={name}
                    className={cn(
                      "flex items-center gap-3 rounded-full border border-border px-3 py-1 text-sm transition-colors lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-0 lg:py-2.5",
                      hovered === name ? "text-primary" : "text-foreground/80"
                    )}
                  >
                    <span className={cn("size-1.5 rounded-full transition-colors", hovered === name ? "bg-secondary" : "bg-primary")} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="paper-grid relative px-4 py-8 sm:px-8 sm:py-10">
            <div className="pointer-events-none absolute left-4 top-4 z-10 min-h-8 sm:left-6 sm:top-6">
              {hovered && (
                <span className="inline-flex rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background">
                  {hovered}
                </span>
              )}
            </div>

            {view === "world" ? (
              <ComposableMap
                projection="geoEqualEarth"
                projectionConfig={{ scale: 165 }}
                width={800}
                height={440}
                className="h-auto w-full"
              >
                <Geographies geography={worldGeo}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const name = geo.properties.name as string
                      const isActive = name in countryLabels
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          onMouseEnter={() => isActive && setHovered(countryLabels[name])}
                          onMouseLeave={() => setHovered(null)}
                          style={geographyStyle(isActive)}
                        />
                      )
                    })
                  }
                </Geographies>
              </ComposableMap>
            ) : (
              <ComposableMap
                projection="geoMercator"
                projectionConfig={{ scale: 700, center: [-52, -14] }}
                width={800}
                height={520}
                className="h-auto w-full"
              >
                <Geographies geography={brazilGeo}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const sigla = geo.properties.sigla as string
                      const isActive = sigla in stateLabels
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          onMouseEnter={() => isActive && setHovered(stateLabels[sigla])}
                          onMouseLeave={() => setHovered(null)}
                          style={geographyStyle(isActive)}
                        />
                      )
                    })
                  }
                </Geographies>
              </ComposableMap>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
