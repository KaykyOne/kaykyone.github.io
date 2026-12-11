import { ArrowUpRight } from "lucide-react"
import { business } from "@/lib/site"
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal"
import { Portrait } from "@/components/portfolio/portrait"

const facts = [
  ["Como trabalho", "Entendo o problema antes de escrever código."],
  ["De onde vem", "Cresci na rotina das autoescolas da família, onde a NovusCFC nasceu."],
  ["Como contratar", "Direto comigo: CNPJ, contrato e nota fiscal."],
] as const

const experiences = [
  { company: "NovusTech", role: "Fundador e desenvolvedor", period: "2024 — hoje", link: "https://thenovustech.com.br/" },
  { company: "EnterScience", role: "Desenvolvedor full-stack", period: "2026 — hoje", link: "https://enterscience.com.br" },
  { company: "Autoescola Danda", role: "Estratégia comercial e digital", period: "2025 — 2026", link: "https://autoescoladanda.com.br" },
  { company: "Autoescola Ideal", role: "Gestão e operação", period: "2023 — 2026", link: "https://autoescolaidealjales.com.br" },
]

const stack = ["Next.js", "React", "TypeScript", "Node.js", "Laravel", "PostgreSQL", "Docker", "OpenAI API", "Figma"]

export function About() {
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <div className="section-shell grid gap-12 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-end lg:gap-20">
        <Reveal>
          <Portrait alt="Retrato de Kayky Zioti" sizes="(min-width: 768px) 34vw, 90vw" className="mx-auto max-w-sm md:max-w-none" />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-5 text-muted-foreground">
              <span className="text-secondary">05</span> <span aria-hidden="true">—</span> Sobre
            </p>
            <h2 className="mb-10 max-w-xl text-[2.4rem] sm:text-6xl lg:text-[4rem]">
              Prazer, <span className="accent-serif text-secondary">Kayky.</span>
            </h2>
          </Reveal>

          <RevealGroup className="mb-12 grid gap-6 sm:grid-cols-3">
            {facts.map(([kicker, text]) => (
              <RevealItem key={kicker} className="border-t border-border pt-4">
                <p className="eyebrow mb-2 text-muted-foreground">{kicker}</p>
                <p className="text-[0.95rem] leading-6">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal>
            <p className="eyebrow mb-3 text-muted-foreground">Experiência</p>
            <ul className="mb-10 border-t border-border">
              {experiences.map((item) => (
                <li key={item.company} className="border-b border-border">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 py-3.5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_6.5rem_auto]"
                  >
                    <span className="font-serif text-lg font-medium tracking-tight transition-transform duration-300 ease-soft group-hover:translate-x-1">{item.company}</span>
                    <span className="col-start-1 text-sm text-muted-foreground sm:col-start-2">{item.role}</span>
                    <span className="hidden font-mono text-xs text-muted-foreground sm:block">{item.period}</span>
                    <ArrowUpRight aria-hidden="true" size={16} className="col-start-2 row-span-2 row-start-1 text-muted-foreground transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-secondary sm:col-start-4 sm:row-span-1" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm leading-7 text-foreground/80">{stack.join(" · ")}</p>
            <p className="mt-3 font-mono text-xs text-muted-foreground">CNPJ {business.cnpj}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
