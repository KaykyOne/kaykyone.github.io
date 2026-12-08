import { Reveal } from "@/components/ui/reveal"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  /** Two-digit position of the section on the page, e.g. "01". */
  index: string
  label: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Optional content aligned to the right of the title on wide screens (stats, controls). */
  aside?: React.ReactNode
  className?: string
  /** Use on the plum stage, where ink is white. */
  onDark?: boolean
}

export function SectionHeading({ index, label, title, description, aside, className, onDark }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16", className)}>
      <div>
        <p className={cn("eyebrow mb-5", onDark ? "text-white/60" : "text-muted-foreground")}>
          <span className={onDark ? "text-hero-accent" : "text-secondary"}>{index}</span>
          <span aria-hidden="true"> — </span>
          {label}
        </p>
        <h2 className="max-w-3xl text-[2.4rem] sm:text-6xl lg:text-[4rem]">{title}</h2>
      </div>
      {(description || aside) && (
        <div className="flex max-w-md flex-col gap-6">
          {description && (
            <p className={cn("text-base leading-7", onDark ? "text-white/70" : "text-muted-foreground")}>{description}</p>
          )}
          {aside}
        </div>
      )}
    </Reveal>
  )
}
