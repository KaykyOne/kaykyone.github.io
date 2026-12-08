import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/site'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'

export function Services() {
  return (
    <section id="servicos" className="py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          index="02"
          label="Serviços"
          title={<>O que posso <span className="accent-serif text-secondary">desenvolver</span> para você</>}
        />

        <RevealGroup className="border-t border-border">
          {services.map((service, index) => (
            <RevealItem key={service.slug} className="border-b border-border">
              <Link
                href={`/servicos/${service.slug}`}
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-7 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_auto] sm:gap-x-8 sm:py-9"
              >
                <span className="eyebrow text-muted-foreground transition-colors duration-300 group-hover:text-secondary">0{index + 1}</span>
                <h3 className="text-2xl transition-transform duration-500 ease-soft group-hover:translate-x-2 sm:text-4xl">
                  {service.shortTitle}
                </h3>
                <p className="col-start-2 row-start-2 max-w-md text-sm leading-6 text-muted-foreground sm:col-start-3 sm:row-start-1">
                  {service.summary}
                </p>
                <span className="arrow-badge col-start-3 row-start-1 size-11 border border-border transition-colors duration-300 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:col-start-4">
                  <ArrowUpRight aria-hidden="true" size={18} />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
