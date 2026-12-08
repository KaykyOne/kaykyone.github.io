import Link from "next/link"
import { ArrowLeft, ArrowUpRight, CircleDotDashed, Layers3, Workflow } from "lucide-react"
import Image from "next/image"
import { withBasePath } from "@/lib/base-path"
import { BrowserFrame } from "@/components/ui/browser-frame"
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal"
import { WhatsappFloatingButton } from "@/components/portfolio/whatsapp-floating-button"

type ProjectSlug = "novuscfc" | "chatzinho"

const projects = {
  novuscfc: {
    eyebrow: "Estudo de projeto · 01",
    name: "NovusCFC",
    category: "Sistema de gestão para autoescolas",
    image: "/novuscfc.png",
    imageSize: [1906, 909],
    frameLabel: "thenovustech.com.br",
    introduction:
      "Uma operação que já conhecia a rotina do setor por dentro ganhou uma camada digital feita para acompanhar o ritmo do balcão, da secretaria e da gestão.",
    context:
      "Em uma rotina cheia de documentos, prazos, mensagens e informações espalhadas, tarefas simples passavam por muitas mãos antes de chegar a uma resposta. O ponto de partida foi organizar o caminho da informação — sem tornar a operação mais difícil do que ela já era.",
    challenge:
      "Criar uma experiência clara para pessoas com papéis diferentes, preservando agilidade no atendimento e dando à gestão uma visão mais confiável do dia a dia.",
    solution:
      "O conceito da plataforma reúne cadastros, acompanhamento de etapas e avisos operacionais em uma interface direta. Em vez de mais uma planilha, a equipe passa a trabalhar a partir de uma fonte comum de informação.",
    outcome: "Menos troca de contexto, mais clareza para decidir o próximo passo e uma operação preparada para crescer sem multiplicar controles paralelos.",
    stack: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "React"],
    principles: ["Fluxos pensados para a rotina real", "Informação centralizada", "Interface simples antes de interface cheia"],
  },
  chatzinho: {
    eyebrow: "Estudo de projeto · 02",
    name: "Chatzinho",
    category: "Atendimento inteligente via WhatsApp",
    image: "/chatzinho.png",
    imageSize: [1914, 907],
    frameLabel: "chatzinho · painel do bot",
    introduction:
      "Um primeiro atendimento que não deixa uma boa oportunidade esperando — e que entrega ao time o contexto certo para continuar a conversa.",
    context:
      "Para muitos negócios, o WhatsApp é a porta de entrada. O problema surge quando cada resposta depende de alguém disponível, a conversa se perde entre mensagens e os contatos com maior intenção não recebem prioridade.",
    challenge:
      "Desenhar uma automação que seja útil sem parecer uma barreira: responder o básico com clareza, entender o interesse da pessoa e saber o momento de passar a conversa adiante.",
    solution:
      "O conceito combina respostas guiadas, uma base de informações do negócio e classificação de intenção. Assim, perguntas recorrentes recebem retorno imediato e cada novo contato chega ao CRM com contexto para a equipe comercial.",
    outcome: "Atendimento inicial mais consistente, menos esforço repetitivo e uma transição mais organizada entre automação e conversa humana.",
    stack: ["Next.js", "TypeScript", "OpenAI API", "Supabase", "WhatsApp"],
    principles: ["Tom de voz configurável", "Automação com saída humana", "Contexto antes da conversão"],
  },
} satisfies Record<ProjectSlug, {
  eyebrow: string
  name: string
  category: string
  image: string
  imageSize: number[]
  frameLabel: string
  introduction: string
  context: string
  challenge: string
  solution: string
  outcome: string
  stack: string[]
  principles: string[]
}>

const principleIcons = [Workflow, Layers3, CircleDotDashed]

export function ProjectCaseStudy({ slug }: { slug: ProjectSlug }) {
  const project = projects[slug]
  const next = slug === "novuscfc" ? { href: "/projetos/chatzinho", name: "Chatzinho" } : { href: "/projetos/novuscfc", name: "NovusCFC" }

  return (
    <main id="conteudo" tabIndex={-1} className="overflow-hidden bg-background text-foreground">
      <section className="hero-surface pt-32 sm:pt-40">
        <div aria-hidden="true" className="hero-grid" style={{ "--grid-x": "50%", "--grid-y": "70%" } as React.CSSProperties} />
        <div className="section-shell relative flow-root">
          <Link
            href="/#projetos"
            className="rise mb-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-white/80 transition-colors hover:border-white/40 hover:text-white"
            style={{ "--d": 0 } as React.CSSProperties}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Voltar aos projetos
          </Link>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-20">
            <div>
              <p className="rise eyebrow mb-6 text-hero-accent" style={{ "--d": 1 } as React.CSSProperties}>{project.eyebrow}</p>
              <h1 className="rise text-[3.4rem] leading-[0.95] sm:text-8xl lg:text-[7.5rem]" style={{ "--d": 2 } as React.CSSProperties}>{project.name}</h1>
            </div>
            <div className="rise lg:pb-3" style={{ "--d": 3 } as React.CSSProperties}>
              <p className="mb-5 font-serif text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl">{project.category}</p>
              <p className="max-w-xl leading-8 text-white/75">{project.introduction}</p>
            </div>
          </div>

          <ul aria-label="Tecnologias" className="rise mt-10 flex flex-wrap gap-2" style={{ "--d": 4 } as React.CSSProperties}>
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/85">{item}</li>
            ))}
          </ul>

          {/* The screenshot overlaps the next section so the product, not the plum, closes the hero. */}
          <div className="rise relative z-10 -mb-24 mt-14 sm:-mb-40 sm:mt-20" style={{ "--d": 5 } as React.CSSProperties}>
            <BrowserFrame label={project.frameLabel} className="mx-auto max-w-5xl">
              <Image
                src={withBasePath(project.image)}
                alt={`Interface do projeto ${project.name}`}
                width={project.imageSize[0]}
                height={project.imageSize[1]}
                priority
                sizes="(min-width: 1024px) 1024px, 92vw"
                className="h-auto w-full"
              />
            </BrowserFrame>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-40 sm:pb-28 sm:pt-64">
        <div className="section-shell grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-24">
          <Reveal className="lg:sticky lg:top-28 lg:h-fit">
            <div className="mb-8 flex items-center gap-4">
              <span className="eyebrow text-secondary">01</span>
              <span className="eyebrow text-muted-foreground">O ponto de partida</span>
              <span aria-hidden="true" className="ruler flex-1 text-foreground" />
            </div>
            <h2 className="text-4xl sm:text-5xl">Um problema que merecia um sistema <span className="accent-serif text-secondary">à altura.</span></h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-10">
            <p className="text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">{project.context}</p>
            <div className="rounded-3xl border border-border bg-card p-7 sm:p-9">
              <p className="eyebrow mb-5 text-secondary">O desafio</p>
              <p className="font-serif text-2xl font-medium leading-[1.25] tracking-[-0.015em] text-foreground sm:text-[1.75rem]">{project.challenge}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <div className="section-shell">
          <Reveal className="mb-12 sm:mb-16">
            <div className="mb-8 flex items-center gap-4 sm:mb-10">
              <span className="eyebrow text-secondary">02</span>
              <span className="eyebrow text-muted-foreground">A resposta</span>
              <span aria-hidden="true" className="ruler flex-1 text-foreground" />
            </div>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
              <h2 className="text-[2.5rem] sm:text-6xl lg:text-[4.25rem]">Menos fricção. Mais <span className="accent-serif text-secondary">contexto.</span></h2>
              <p className="text-lg leading-8 text-muted-foreground lg:pt-2">{project.solution}</p>
            </div>
          </Reveal>
          <RevealGroup className="grid gap-px overflow-hidden rounded-4xl border border-border bg-border md:grid-cols-3">
            {project.principles.map((principle, index) => {
              const Icon = principleIcons[index] ?? CircleDotDashed
              return (
                <RevealItem key={principle} className="bg-card p-7 sm:p-9">
                  <div className="mb-12 flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="eyebrow text-muted-foreground">Princípio 0{index + 1}</span>
                  </div>
                  <h3 className="text-2xl leading-tight">{principle}</h3>
                </RevealItem>
              )
            })}
          </RevealGroup>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="section-shell">
          <Reveal className="hero-surface overflow-hidden rounded-4xl px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div aria-hidden="true" className="hero-grid" style={{ "--grid-x": "80%", "--grid-y": "20%" } as React.CSSProperties} />
            <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:gap-20">
              <div>
                <p className="eyebrow mb-8 text-hero-accent">Direção do projeto</p>
                <p className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] sm:text-5xl">“{project.outcome}”</p>
              </div>
              <div>
                <p className="eyebrow mb-5 text-white/65">Tecnologias</p>
                <ul className="mb-10 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/85">{item}</li>
                  ))}
                </ul>
                <Link href="/#contato" className="brutal-button btn-light group min-h-14 justify-between py-2 pl-7 pr-2.5 text-base">
                  Conversar sobre um projeto
                  <span className="arrow-badge size-10 bg-[#440c38] text-white group-hover:rotate-45">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <Link href={next.href} className="group block transition-colors duration-500 hover:bg-surface">
          <div className="section-shell flex items-center justify-between gap-6 py-12 sm:py-16">
            <div>
              <p className="eyebrow mb-4 text-muted-foreground">Quer ver o próximo projeto?</p>
              <p className="font-serif text-4xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-primary sm:text-7xl">
                <span className="sr-only">Conhecer </span>{next.name}
              </p>
            </div>
            <span className="arrow-badge size-14 border border-border text-foreground group-hover:rotate-45 group-hover:border-transparent group-hover:bg-primary group-hover:text-primary-foreground sm:size-20">
              <ArrowUpRight size={26} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </section>

      <WhatsappFloatingButton message={`Olá, Kayky! Vi o projeto ${project.name} e gostaria de conversar sobre um projeto.`} />
    </main>
  )
}
