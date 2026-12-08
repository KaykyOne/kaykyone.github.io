import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { business, hiringSteps, services, whatsappHref } from '@/lib/site'
import { serviceProjects } from '@/lib/service-projects'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal'
import { WhatsappIcon } from '@/components/ui/whatsapp-icon'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'
import { ServiceProjectExamples } from '@/components/portfolio/service-project-examples'
import { WhatsappFloatingButton } from '@/components/portfolio/whatsapp-floating-button'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()
  const url = `${business.url}/servicos/${slug}`
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'pt_BR', siteName: business.name, url, title: `${service.title} | ${business.name}`, description: service.description, images: [`${business.url}/kaykyzioti.png`] },
    twitter: { card: 'summary_large_image', title: `${service.title} | ${business.name}`, description: service.description, images: [`${business.url}/kaykyzioti.png`] },
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()
  const url = `${business.url}/servicos/${slug}`
  const quoteHref = whatsappHref(`Olá, Kayky! Gostaria de um orçamento para ${service.shortTitle.toLowerCase()}.`)
  const examplesCount = serviceProjects[service.slug]?.length ?? 0
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': `${url}#service`, name: service.title, description: service.description, url, serviceType: service.title, provider: { '@id': `${business.url}/#organization` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: business.url },
        { '@type': 'ListItem', position: 2, name: service.title, item: url },
      ] },
    ],
  }
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="bg-background text-foreground">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        <section className="hero-surface overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
          <div aria-hidden="true" className="hero-grid" />
          <div className="section-shell relative grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
            <div>
              <Link href="/#servicos" className="rise mb-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-white/80 transition-colors hover:border-white/40 hover:text-white" style={{ '--d': 0 } as React.CSSProperties}>
                <ArrowLeft size={16} aria-hidden="true" /> Todos os serviços
              </Link>
              <p className="rise eyebrow mb-6 text-hero-accent" style={{ '--d': 1 } as React.CSSProperties}>{business.name} · Desenvolvimento para empresas</p>
              <h1 className="rise mb-8 max-w-4xl text-[2.6rem] leading-[1] sm:text-6xl lg:text-[4.75rem]" style={{ '--d': 2 } as React.CSSProperties}>{service.title}</h1>
              <p className="rise mb-9 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl" style={{ '--d': 3 } as React.CSSProperties}>{service.summary}</p>
              <div className="rise flex flex-col gap-3 sm:flex-row" style={{ '--d': 4 } as React.CSSProperties}>
                <Link href={quoteHref} target="_blank" rel="noopener noreferrer" className="brutal-button btn-light group min-h-14 justify-between py-2 pl-7 pr-2.5 text-base">
                  Pedir orçamento
                  <span className="arrow-badge size-10 bg-[#440c38] text-white group-hover:rotate-45"><ArrowUpRight size={18} aria-hidden="true" /></span>
                </Link>
                <Link href="#exemplos" className="brutal-button btn-outline-light min-h-14 px-7 text-base">Ver trabalhos realizados</Link>
              </div>
              <p className="rise mt-7 font-mono text-xs leading-6 text-white/65" style={{ '--d': 5 } as React.CSSProperties}>Contrato e emissão de nota fiscal · CNPJ {business.cnpj}</p>
            </div>

            <aside aria-label="O que este serviço inclui" className="rise glass rounded-3xl p-6 sm:p-7" style={{ '--d': 4 } as React.CSSProperties}>
              <div className="mb-5 flex items-center gap-4">
                <p className="eyebrow text-white/70">O que inclui</p>
                <span aria-hidden="true" className="ruler flex-1 text-white" />
              </div>
              <ul>
                {service.deliverables.map(([title], index) => (
                  <li key={title} className="flex items-baseline gap-4 border-t border-white/12 py-4 first:border-t-0 first:pt-0 last:pb-0">
                    <span className="eyebrow text-hero-accent">0{index + 1}</span>
                    <span className="font-serif text-xl font-medium tracking-tight">{title}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="visao-geral" className="py-20 sm:py-28">
          <div className="section-shell">
            <SectionHeading
              index="01"
              label="O serviço"
              title="Uma solução pensada para a sua operação"
              description={service.problem}
            />
            <RevealGroup className="grid gap-4 lg:grid-cols-3">
              {service.deliverables.map(([title, description], index) => (
                <RevealItem key={title} className="brutal-panel panel-hover flex flex-col p-7 sm:p-8">
                  <span className="mb-12 font-serif text-5xl font-semibold tracking-[-0.03em] text-primary/20">0{index + 1}</span>
                  <h3 className="mb-4 text-2xl sm:text-[1.7rem]">{title}</h3>
                  <p className="leading-7 text-muted-foreground">{description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section className="bg-surface py-20 sm:py-28">
          <div className="section-shell">
            <SectionHeading
              index="02"
              label="Da demanda ao contrato"
              title="Como começa a contratação"
            />
            <RevealGroup className="grid gap-px overflow-hidden rounded-4xl border border-border bg-border lg:grid-cols-3">
              {hiringSteps.map(([title, description], index) => (
                <RevealItem key={title} className="bg-card p-7 sm:p-9">
                  <div className="mb-10 flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full bg-primary font-serif text-lg font-semibold text-primary-foreground">{index + 1}</span>
                    <span aria-hidden="true" className="ruler flex-1 text-foreground" />
                  </div>
                  <h3 className="mb-3 text-2xl"><span className="sr-only">0{index + 1}. </span>{title}</h3>
                  <p className="leading-7 text-muted-foreground">{description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <ServiceProjectExamples slug={service.slug} />

        <section className="py-20 sm:py-28">
          <div className="section-shell">
            <Reveal>
              <Link href={service.projectHref} className="brutal-panel group grid gap-8 rounded-4xl p-7 hover:border-primary/30 hover:shadow-card-hover sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:p-12">
                <div>
                  <p className="eyebrow mb-6 text-secondary">Projeto relacionado</p>
                  <h2 className="mb-5 text-3xl sm:text-5xl">Conheça {service.project}</h2>
                  <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{service.projectDescription}</p>
                </div>
                <span className="inline-flex items-center gap-3 font-medium text-primary">
                  Ver projeto
                  <span className="arrow-badge size-12 bg-primary text-primary-foreground group-hover:rotate-45"><ArrowUpRight size={20} aria-hidden="true" /></span>
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="duvidas" className="bg-surface py-20 sm:py-28">
          <div className="section-shell grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <div className="mb-8 flex items-center gap-4">
                <span className="eyebrow text-secondary">{examplesCount ? '04' : '03'}</span>
                <span className="eyebrow text-muted-foreground">Perguntas frequentes</span>
                <span aria-hidden="true" className="ruler flex-1 text-foreground" />
              </div>
              <h2 className="mb-6 text-4xl sm:text-5xl">Dúvidas sobre o serviço</h2>
              <p className="max-w-md leading-7 text-muted-foreground">
                Não encontrou a sua?{' '}
                <Link href={quoteHref} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4 hover:text-secondary">Pergunte pelo WhatsApp</Link>.
              </p>
            </Reveal>
            <div className="space-y-3">
              {service.questions.map(([question, answer]) => (
                <details key={question} className="disclosure"><summary>{question}</summary><p className="px-5 pb-6 leading-7 text-muted-foreground sm:px-6">{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section id="orcamento" className="py-12 sm:py-16">
          <div className="section-shell">
            <Reveal className="hero-surface overflow-hidden rounded-4xl px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
              <div aria-hidden="true" className="hero-grid" style={{ '--grid-x': '20%', '--grid-y': '20%' } as React.CSSProperties} />
              <div className="relative">
                <div className="mb-8 flex items-center gap-4">
                  <span className="eyebrow text-hero-accent">Orçamento</span>
                  <span aria-hidden="true" className="ruler flex-1 text-white" />
                </div>
                <h2 className="mb-7 max-w-4xl text-[2.4rem] sm:text-6xl">Conte o que sua empresa precisa desenvolver</h2>
                <p className="mb-9 max-w-2xl text-lg leading-8 text-white/80">Fale diretamente com Kayky Zioti para avaliar sua demanda e solicitar uma proposta. Contrato, emissão de nota fiscal e CNPJ {business.cnpj}.</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link href={quoteHref} target="_blank" rel="noopener noreferrer" className="brutal-button btn-whatsapp group min-h-14 justify-between py-2 pl-6 pr-2.5 text-base">
                    <span className="flex items-center gap-2.5"><WhatsappIcon className="size-6 shrink-0" />Pedir orçamento pelo WhatsApp</span>
                    <span className="arrow-badge size-10 bg-whatsapp-foreground text-whatsapp group-hover:rotate-45"><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </Link>
                  <Link href={`mailto:${business.email}`} className="brutal-button btn-outline-light min-h-14 text-base">Prefiro conversar por e-mail</Link>
                </div>
                <p className="mt-7 max-w-2xl text-sm leading-6 text-white/70">Envie seu objetivo, uma breve descrição do projeto e o prazo desejado para começarmos a conversa.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <nav aria-label="Outros serviços" className="section-shell pb-20 pt-10 sm:pb-28">
          <div className="mb-2 flex items-center gap-4">
            <p className="eyebrow text-muted-foreground">Outros serviços para sua empresa</p>
            <span aria-hidden="true" className="ruler flex-1 text-foreground" />
          </div>
          <ul>
            {services.filter((item) => item.slug !== slug).map((item) => (
              <li key={item.slug} className="border-b border-border">
                <Link href={`/servicos/${item.slug}`} className="group flex min-h-20 items-center justify-between gap-6 py-5 transition-[padding] duration-300 hover:pl-2">
                  <span className="font-serif text-2xl font-medium tracking-tight transition-colors group-hover:text-primary sm:text-4xl">{item.shortTitle}</span>
                  <span className="arrow-badge size-11 border border-border text-foreground group-hover:rotate-45 group-hover:border-transparent group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight size={18} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
      <WhatsappFloatingButton message={`Olá, Kayky! Gostaria de conversar sobre ${service.shortTitle.toLowerCase()}.`} />
    </>
  )
}
