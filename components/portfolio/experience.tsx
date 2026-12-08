import { ArrowUpRight } from "lucide-react"
import { RevealGroup, RevealItem } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/portfolio/section-heading"

const experiences = [
  {
    id: "novustech",
    company: "NovusTech",
    role: "Desenvolvedor / Fundador",
    period: "2024 - Presente",
    description: "Lidero o desenvolvimento de soluções web criadas a partir de problemas reais de negócio. A NovusCFC nasceu da vivência direta com a rotina de autoescolas familiares e evoluiu para uma solução voltada a organizar processos, reduzir trabalho manual e facilitar a gestão do setor.",
    skills: ["React", "Node.js", "TypeScript", ".NET", "PostgreSQL", "Docker", "UX/UI", "Figma"],
    link: "https://thenovustech.com.br/",
  },
  {
    id: "enterscience",
    company: "EnterScience",
    role: "Desenvolvimento de Software Full-Stack",
    period: "2026 - Presente",
    description: "Atuo no desenvolvimento de soluções web, contribuindo para projetos de pesquisa e inovação. Participo de etapas de análise, implementação e testes, aplicando uma visão prática de produto, processos e entrega técnica.",
    skills: ["Laravel", "PHP", "Next", "Tailwind CSS", "TypeScript", "PostgreSQL", "Git"],
    link: "https://enterscience.com.br",
  },
  {
    id: "danda",
    company: "Autoescola Danda",
    role: "Estratégia comercial e digitalização",
    period: "2025 - 2026",
    description: "Atuação próxima à rotina comercial e operacional de uma autoescola familiar, com contato direto com atendimento, captação, organização de informações e oportunidades de melhoria em processos. Essa vivência fortaleceu minha capacidade de entender o negócio antes de propor soluções digitais.",
    skills: ["Meta Ads", "Google Ads", "UX/UI", "Figma", "Instagram Ads"],
    link: "https://autoescoladanda.com.br",
  },
  {
    id: "ideal",
    company: "Autoescola Ideal",
    role: "Gestão administrativa e operação",
    period: "2023 - 2026",
    description: "Atuação na rotina administrativa e operacional de uma autoescola familiar, acompanhando organização interna, atendimento, gestão de informações e suporte aos processos do dia a dia. Essa experiência serviu como base para identificar oportunidades de digitalização no setor.",
    skills: ["Python", "JavaScript", "UX/UI", "Excel"],
    link: "https://autoescolaidealjales.com.br",
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          index="05"
          label="Trajetória profissional"
          title={<span>Experiência</span>}
        />

        <RevealGroup className="border-t border-border">
          {experiences.map((experience) => {
            const isCurrent = experience.period.includes("Presente")
            return (
              <RevealItem key={experience.id} className="border-b border-border">
                <article className="grid gap-x-10 gap-y-4 py-9 sm:py-11 lg:grid-cols-[11rem_minmax(0,0.9fr)_minmax(0,1.1fr)]">
                  <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-3 lg:pt-2">
                    <p className="font-mono text-xs text-muted-foreground">{experience.period}</p>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-2.5 py-1 text-[0.7rem] font-medium text-primary">
                        <span className="size-1.5 rounded-full bg-secondary" />
                        Atual
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-2 text-3xl tracking-[-0.028em] sm:text-4xl">{experience.company}</h3>
                    <p className="mb-5 text-base font-medium text-primary">{experience.role}</p>
                    <a
                      href={experience.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar o site: ${experience.company}`}
                      className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-[6px] transition-colors hover:text-primary hover:decoration-primary"
                    >
                      Visitar o site
                      <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
                    </a>
                  </div>

                  <div>
                    <p className="mb-6 leading-7 text-muted-foreground">{experience.description}</p>
                    <ul aria-label={`Tecnologias e ferramentas: ${experience.company}`} className="flex flex-wrap gap-2">
                      {experience.skills.map((skill) => (
                        <li key={skill} className="brutal-tag">{skill}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
