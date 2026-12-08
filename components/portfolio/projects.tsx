import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { withBasePath } from "@/lib/base-path"
import { cn } from "@/lib/utils"
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal"
import { BrowserFrame } from "@/components/ui/browser-frame"
import { SectionHeading } from "@/components/portfolio/section-heading"

const featuredProjects = [
  {
    title: "NovusCFC",
    category: "Sistema de gestão para autoescolas",
    description: "Cadastros, etapas do processo e avisos da operação num só lugar. Menos planilha, menos retrabalho no balcão.",
    image: "/novuscfc.png",
    imageSize: [1906, 909],
    frameLabel: "thenovustech.com.br",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    caseStudyHref: "/projetos/novuscfc",
  },
  {
    title: "Chatzinho",
    category: "Atendimento inteligente via WhatsApp",
    description: "Responde dúvidas na hora, entende a intenção do cliente e entrega o lead no CRM com contexto para o time comercial.",
    image: "/chatzinho.png",
    imageSize: [1914, 907],
    frameLabel: "chatzinho · painel do bot",
    stack: ["OpenAI API", "Supabase", "WhatsApp"],
    caseStudyHref: "/projetos/chatzinho",
  },
]

const deliveredSites = [
  { name: "NovusTech", link: "https://thenovustech.com.br/", kind: "Software house" },
  { name: "Legalize Obras", link: "https://legalizeobras.com.br/", kind: "Regularização de obras" },
  { name: "Autoescola Danda", link: "https://autoescoladanda.com.br", kind: "Autoescola" },
  { name: "Autoescola Ideal", link: "https://autoescolaidealjales.com.br", kind: "Autoescola" },
  { name: "Baruch Marketplace", link: "https://baruchmarketplace.com/", kind: "Marketplace" },
  { name: "Chá de Bebê do Teodoro", link: "https://chadoteodoro.github.io/", kind: "Evento" },
  { name: "Loco por Vino", link: "https://www.locoporvino.com/", kind: "Vinhos" },
  { name: "Bethel Elevadores", link: "https://www.bethelelevadores.com.br/", kind: "Elevadores" },
]

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "")

export function Projects() {
  return (
    <section id="projetos" className="bg-surface py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          index="01"
          label="Projetos"
          title={<>Trabalhos em <span className="accent-serif text-secondary">produção</span></>}
          description="Sistemas e sites rodando de verdade, usados todo dia por empresas e seus clientes."
        />

        <div className="grid gap-20 sm:gap-28">
          {featuredProjects.map((project, index) => {
            const flipped = index % 2 === 1
            return (
              <Reveal key={project.title}>
                <Link
                  href={project.caseStudyHref}
                  className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div className={cn("lg:col-span-8", flipped && "lg:order-2")}>
                    <BrowserFrame label={project.frameLabel} className="transition-[transform,box-shadow] duration-500 ease-soft group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_70px_-30px_rgba(26,6,21,0.7)]">
                      <Image
                        src={withBasePath(project.image)}
                        alt={`Tela do projeto ${project.title}`}
                        width={project.imageSize[0]}
                        height={project.imageSize[1]}
                        loading="lazy"
                        sizes="(min-width: 1024px) 56vw, 92vw"
                        className="h-auto w-full"
                      />
                    </BrowserFrame>
                  </div>

                  <div className={cn("lg:col-span-4", flipped && "lg:order-1")}>
                    <p className="eyebrow mb-4 text-muted-foreground">
                      <span className="text-secondary">0{index + 1}</span> <span aria-hidden="true">—</span> {project.category}
                    </p>
                    <h3 className="mb-4 text-4xl sm:text-5xl">{project.title}</h3>
                    <p className="mb-6 max-w-md text-base leading-7 text-muted-foreground">{project.description}</p>
                    <ul className="mb-8 flex flex-wrap gap-2" aria-label="Tecnologias">
                      {project.stack.map((tech) => (
                        <li key={tech} className="brutal-tag">{tech}</li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-3 text-sm font-medium">
                      Ver estudo de caso
                      <span className="arrow-badge size-10 border border-border transition-colors duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-24 sm:mt-32">
          <Reveal className="mb-8 flex items-end justify-between gap-6">
            <h3 className="text-2xl sm:text-3xl">Outros sites entregues</h3>
            <p className="eyebrow text-muted-foreground">{deliveredSites.length} no ar</p>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {deliveredSites.map((site) => (
              <RevealItem key={site.name}>
                <a
                  href={site.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-4 sm:gap-8 sm:p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="eyebrow truncate text-muted-foreground">{site.kind}</span>
                    <ArrowUpRight aria-hidden="true" size={17} className="shrink-0 text-muted-foreground transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-secondary" />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-medium leading-tight tracking-tight sm:text-xl">{site.name}</p>
                    <p className="truncate font-mono text-xs text-muted-foreground">{hostOf(site.link)}</p>
                  </div>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
