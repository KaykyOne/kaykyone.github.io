import { ArrowUpRight } from 'lucide-react'
import { serviceProjects } from '@/lib/service-projects'
import { SectionHeading } from '@/components/portfolio/section-heading'
import { RevealGroup, RevealItem } from '@/components/ui/reveal'

export function ServiceProjectExamples({ slug }: { slug: string }) {
  const projects = serviceProjects[slug] || []
  if (!projects.length) return null

  return (
    <section id="exemplos" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          index="03"
          label="Experiência em projetos reais"
          title="Exemplos de trabalhos realizados"
          description="Uma seleção de projetos contratados pelo 99Freelas. Conheça o tipo de solução e os recursos envolvidos em cada trabalho."
        />
        <RevealGroup className="grid gap-4 lg:grid-cols-2">
          {projects.map((project, index) => (
            <RevealItem key={project.url} className="h-full">
              <article className="brutal-panel flex h-full flex-col p-7 hover:border-primary/30 sm:p-9">
                <div className="mb-8 flex items-center justify-between gap-4">
                  <p className="eyebrow text-secondary">{project.category}</p>
                  <span className="eyebrow text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mb-4 text-2xl leading-tight sm:text-[2rem]">{project.title}</h3>
                <p className="mb-8 flex-1 leading-7 text-muted-foreground">{project.description}</p>
                <p className="mb-3 text-xs font-medium text-muted-foreground">Tecnologias e recursos</p>
                <ul aria-label={`Tecnologias e recursos: ${project.title}`} className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => <li key={technology} className="brutal-tag">{technology}</li>)}
                </ul>
                {project.suggestedStack && (
                  <details className="mb-6 border-t border-border pt-3">
                    <summary className="cursor-pointer py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">Tecnologias para projetos semelhantes</summary>
                    <ul aria-label={`Stack sugerida: ${project.title}`} className="mt-2 flex flex-wrap gap-2">
                      {project.suggestedStack.map((technology) => <li key={technology} className="brutal-tag border-transparent bg-primary/10 text-primary">{technology}</li>)}
                    </ul>
                  </details>
                )}
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 w-fit items-center gap-2 border-t border-transparent text-sm font-medium text-primary underline decoration-primary/30 underline-offset-[6px] transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Ver projeto no 99Freelas <ArrowUpRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
