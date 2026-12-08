import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"
import { business, services, socials } from "@/lib/site"

const socialLinks = [
  { href: socials.github, label: "GitHub", icon: Github, external: true },
  { href: socials.linkedin, label: "LinkedIn", icon: Linkedin, external: true },
  { href: `mailto:${business.email}`, label: "E-mail", icon: Mail, external: false },
]

const linkClass = "text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="section-shell flex flex-col gap-10 py-12 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Link href="/" className="mb-3 inline-flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-primary font-serif text-xs font-semibold text-primary-foreground">KZ</span>
            <span className="font-serif text-lg font-semibold tracking-tight">{business.name}</span>
          </Link>
          <p className="font-mono text-xs text-muted-foreground">CNPJ {business.cnpj}</p>
        </div>

        <nav aria-label="Serviços">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicos/${service.slug}`} className={linkClass}>{service.shortTitle}</Link>
              </li>
            ))}
            <li><Link href="/projetos/novuscfc" className={linkClass}>NovusCFC</Link></li>
            <li><Link href="/projetos/chatzinho" className={linkClass}>Chatzinho</Link></li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {socialLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-foreground/30 hover:text-foreground"
              aria-label={item.label}
            >
              <item.icon size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
      <div className="section-shell border-t border-border py-5 text-xs text-muted-foreground">
        © {new Date().getFullYear()} {business.name}. Todos os direitos reservados.
      </div>
    </footer>
  )
}
