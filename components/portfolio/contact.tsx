import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/ui/reveal"
import { WhatsappIcon } from "@/components/ui/whatsapp-icon"
import { business, hiringSteps, whatsappHref } from "@/lib/site"

export function Contact() {
  return (
    <section id="contato" className="py-24 sm:py-32">
      <div className="section-shell">
        <Reveal className="text-center">
          <p className="eyebrow mb-8 text-muted-foreground">
            <span className="text-secondary">06</span> <span aria-hidden="true">—</span> Contato
          </p>
          <h2 className="mx-auto mb-8 max-w-4xl text-[2.8rem] sm:text-7xl lg:text-[6rem]">
            Vamos <span className="accent-serif text-secondary">conversar?</span>
          </h2>
          <p className="mx-auto mb-10 max-w-md text-base leading-7 text-muted-foreground sm:text-lg">
            Conte o que sua empresa precisa. Eu respondo com escopo, prazo e proposta.
          </p>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <Link
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-button btn-whatsapp group min-h-14 py-2 pl-6 pr-2.5 text-base"
            >
              <WhatsappIcon className="size-6 shrink-0" />
              Pedir orçamento
              <span className="arrow-badge size-10 bg-whatsapp-foreground text-whatsapp group-hover:rotate-45">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
            <Link href={`mailto:${business.email}`} className="link-underline text-sm font-medium">
              {business.email}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ol className="mx-auto mt-20 grid max-w-4xl gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
            {hiringSteps.map(([title], index) => (
              <li key={title} className="flex items-baseline gap-3 bg-background px-6 py-5">
                <span className="eyebrow text-secondary">0{index + 1}</span>
                <span className="text-sm font-medium">{title}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
