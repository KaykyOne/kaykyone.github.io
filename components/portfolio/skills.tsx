import { Database, Layout, Palette, Server, Sparkles, Terminal } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"
import { SectionHeading } from "@/components/portfolio/section-heading"

const skillCategories = [
  {
    icon: Layout,
    title: "Front-end e UI",
    skills: ["React", "Next.js", "Astro", "TypeScript", "TailwindCSS", "Figma", "Responsive Design"],
  },
  {
    icon: Server,
    title: "Back-end e APIs",
    skills: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Authentication", "PHP/Laravel"],
  },
  {
    icon: Database,
    title: "Banco de dados e dados",
    skills: ["PostgreSQL", "MongoDB", "Prisma ORM", "Query Optimization", "Data Modeling"],
  },
  {
    icon: Terminal,
    title: "DevOps e infraestrutura",
    skills: ["Docker", "Git & GitHub", "CI/CD", "Linux", "Performance Tuning"],
  },
  {
    icon: Sparkles,
    title: "IA e automação",
    skills: ["OpenAI API", "Prompt Engineering", "Local LLMs", "Chatbots", "Automação"],
  },
  {
    icon: Palette,
    title: "Design e UX",
    skills: ["UX/UI Design", "Figma", "User Research", "Wireframing", "Prototyping"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="bg-surface py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          index="06"
          label="Repertório técnico"
          title={<>Competências <span className="accent-serif text-secondary">técnicas</span></>}
        />

        <Reveal>
          <ul className="grid gap-px overflow-hidden rounded-4xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <li key={category.title} className="group bg-card p-7 transition-colors duration-300 hover:bg-background sm:p-9">
                <div className="mb-10 flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <category.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="eyebrow text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mb-5 text-2xl">{category.title}</h3>
                <ul aria-label={category.title} className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="brutal-tag">{skill}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
