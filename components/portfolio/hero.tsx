import { ArrowDown, ArrowUpRight, Star } from "lucide-react"
import Link from "next/link"
import { whatsappHref } from "@/lib/site"
import { reviews } from "@/lib/reviews"
import { countryLabels } from "@/lib/clients"
import { SplitWords } from "@/components/ui/split-words"
import { Portrait } from "@/components/portfolio/portrait"

const stats = [
  { value: "5,0", label: `${reviews.length} avaliações`, star: true },
  { value: "+856", label: "usuários em produção" },
  { value: String(Object.keys(countryLabels).length), label: "países atendidos" },
]

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="section-shell grid min-h-[100svh] items-center gap-12 pb-16 pt-32 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:pb-20 lg:pt-28">
        <div>
          <p className="rise eyebrow mb-8 text-muted-foreground" style={{ "--d": 0 } as React.CSSProperties}>
            Kayky Zioti <span aria-hidden="true">—</span> desenvolvedor full-stack
          </p>

          <h1 className="mb-8 max-w-[14ch] text-[clamp(2.6rem,11vw,3.4rem)] leading-[0.98] sm:text-[5rem] xl:text-[6rem]">
            <SplitWords parts={["Software", { text: "sob medida", className: "accent-serif text-secondary" }, "para empresas."]} start={1} />
          </h1>

          <p className="rise mb-10 max-w-md text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8" style={{ "--d": 5 } as React.CSSProperties}>
            Sistemas, sites e automação com IA. Atendimento direto, com contrato e nota fiscal.
          </p>

          <div className="rise flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--d": 6 } as React.CSSProperties}>
            <Link
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-button btn-primary group min-h-14 py-2 pl-7 pr-2.5 text-base"
            >
              Pedir orçamento
              <span className="arrow-badge size-10 bg-primary-foreground/15 group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
            <Link href="#projetos" className="link-underline group inline-flex min-h-11 items-center gap-2 text-sm font-medium">
              Ver projetos
              <ArrowDown size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
          </div>

          <dl className="rise mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-7 sm:mt-20" style={{ "--d": 7 } as React.CSSProperties}>
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 text-xs text-muted-foreground">{stat.label}</dt>
                <dd className="flex items-center gap-1.5 font-serif text-3xl font-semibold tracking-[-0.03em]">
                  {stat.value}
                  {stat.star && <Star size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" className="text-secondary" />}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise hidden lg:block" style={{ "--d": 3 } as React.CSSProperties}>
          <Portrait priority sizes="(min-width: 1024px) 36vw, 0px" />
        </div>
      </div>
    </section>
  )
}
