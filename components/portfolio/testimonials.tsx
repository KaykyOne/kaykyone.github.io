import { ArrowUpRight, Star } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"
import { freelancerProfile, reviews } from "@/lib/reviews"
import { cn } from "@/lib/utils"

// The most detailed accounts; short one-word ratings stay on the 99Freelas profile.
const featured = [...reviews].filter((review) => review.quote.length >= 60).slice(0, 8)

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} role="img" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  )
}

function Card({ review }: { review: (typeof featured)[number] }) {
  return (
    <figure className="flex h-full w-[20rem] flex-col rounded-3xl border border-border bg-card p-6 sm:w-[23rem] sm:p-7">
      <Stars className="mb-4 text-secondary" />
      <blockquote className="mb-5 line-clamp-6 flex-1 text-[0.95rem] leading-7">“{review.quote}”</blockquote>
      <figcaption className="border-t border-border pt-4 text-sm font-medium leading-5">{review.project}</figcaption>
    </figure>
  )
}

export function Testimonials() {
  return (
    <section id="avaliacoes" className="overflow-hidden bg-surface py-24 sm:py-32">
      <Reveal className="section-shell mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="eyebrow mb-5 text-muted-foreground">
            <span className="text-secondary">03</span> <span aria-hidden="true">—</span> Avaliações
          </p>
          <h2 className="max-w-3xl text-[2.4rem] sm:text-6xl lg:text-[4rem]">
            Quem contratou, <span className="accent-serif text-secondary">recomenda</span>
          </h2>
        </div>
        <div className="flex items-center gap-5">
          <p className="font-serif text-6xl font-semibold leading-none tracking-[-0.05em] sm:text-7xl">5,0</p>
          <div>
            <Stars className="mb-1.5 text-secondary" />
            <p className="mb-1 text-sm text-muted-foreground">{reviews.length} avaliações no 99Freelas</p>
            <a href={freelancerProfile} target="_blank" rel="noopener noreferrer" className="link-underline group inline-flex items-center gap-1 text-sm font-medium">
              Ver todas
              <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Endless row: the list is rendered twice and the track slides by half its width (pure CSS, pauses on hover).
          With reduced motion the row stays still and scrolls sideways instead. */}
      <div className="marquee marquee-fade motion-reduce:overflow-x-auto">
        <div className="marquee-track flex w-max" style={{ "--marquee-duration": "70s" } as React.CSSProperties}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex gap-4 pr-4" aria-hidden={copy === 1 || undefined}>
              {featured.map((review) => (
                <li key={review.project}>
                  <Card review={review} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
