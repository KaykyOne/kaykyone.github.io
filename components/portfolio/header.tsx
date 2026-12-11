'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { business, services, whatsappHref } from '@/lib/site'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { WhatsappIcon } from '@/components/ui/whatsapp-icon'

const homeNavigation = [
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Avaliações', href: '/#avaliacoes' },
  { label: 'Clientes', href: '/#clientes' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contato', href: '/#contato' },
]
const serviceNavigation = [
  { label: 'Todos os serviços', href: '/#servicos' },
  { label: 'O serviço', href: '#visao-geral' },
  { label: 'Exemplos', href: '#exemplos' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#orcamento' },
]

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const service = services.find((item) => pathname === `/servicos/${item.slug}`)
  const navItems = service ? serviceNavigation : homeNavigation
  const contactHref = whatsappHref(service ? `Olá, Kayky! Gostaria de conversar sobre ${service.shortTitle.toLowerCase()}.` : undefined)
  const isHome = pathname === '/'
  // Inner pages open on the plum stage; the home hero is paper, so it keeps dark ink.
  const overHero = !isScrolled && !isHome
  const atTop = !isScrolled && isHome

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 64)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav item whose section currently crosses the middle of the viewport.
  useEffect(() => {
    const onThisPage = service ? serviceNavigation.filter((item) => item.href.startsWith('#')) : pathname === '/' ? homeNavigation : []
    const targets = onThisPage
      .map((item) => ({ href: item.href, element: document.getElementById(item.href.split('#')[1]) }))
      .filter((target): target is { href: string; element: HTMLElement } => target.element !== null)
    setActiveHref(null)
    if (!targets.length) return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = targets.find((target) => target.element === entry.target)?.href
          if (!href) continue
          if (entry.isIntersecting) visible.add(href)
          else visible.delete(href)
        }
        // When two sections overlap the band, the one further down the page wins.
        const current = [...targets].reverse().find((target) => visible.has(target.href))
        setActiveHref(current?.href ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    targets.forEach((target) => observer.observe(target.element))
    return () => observer.disconnect()
  }, [pathname, service])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setIsMobileMenuOpen(false)
    }
    const breakpoint = window.matchMedia('(min-width: 1024px)')
    const onResize = () => { if (breakpoint.matches) setIsMobileMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutsideClick)
    breakpoint.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutsideClick)
      breakpoint.removeEventListener('change', onResize)
    }
  }, [isMobileMenuOpen])

  const iconButton = cn(
    'size-10 place-items-center rounded-full transition-colors duration-300',
    overHero ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-muted text-foreground hover:bg-border'
  )

  return (
    <>
      <a href="#conteudo" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-foreground px-5 py-3 text-background focus:translate-y-0">Pular para o conteúdo</a>
      <ScrollProgress className="z-[60] h-0.5 bg-secondary" />
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            'relative mx-auto max-w-[80rem] rounded-full border backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow,color] duration-300',
            overHero
              ? 'border-white/15 bg-white/[0.08] text-white'
              : atTop
                ? 'border-transparent bg-transparent text-foreground'
                : 'border-border bg-background/80 text-foreground shadow-soft'
          )}
        >
          <nav aria-label="Navegação principal" className="flex h-14 items-center justify-between gap-3 pl-2 pr-2 sm:h-16 sm:pl-3 sm:pr-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <Link href="/#conteudo" aria-label="Kayky Zioti — início" onClick={() => setIsMobileMenuOpen(false)} className="flex min-h-11 shrink-0 items-center gap-3 rounded-full pr-3">
              <span
                className={cn(
                  'grid size-10 place-items-center rounded-full font-serif text-sm font-semibold tracking-tight transition-colors duration-300',
                  overHero ? 'bg-white text-[#440c38]' : 'bg-primary text-primary-foreground'
                )}
              >
                KZ
              </span>
              <span className="font-serif text-[1.05rem] font-semibold tracking-tight">{business.name}</span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const isActive = activeHref === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'inline-flex min-h-10 items-center rounded-full px-4 text-sm transition-colors duration-300',
                        overHero
                          ? isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'
                          : isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center justify-end gap-2">
              <AnimatedThemeToggler aria-label="Alternar tema claro e escuro" variant="circle" className={cn(iconButton, 'hidden lg:grid [&_svg]:size-4')} />
              <Link href={contactHref} target="_blank" rel="noopener noreferrer" className="brutal-button btn-whatsapp hidden min-h-10 px-5 py-2 text-sm sm:inline-flex">
                <WhatsappIcon className="size-[1.15rem]" />
                Pedir orçamento
              </Link>
              <button ref={toggleRef} type="button" aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isMobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMobileMenuOpen((open) => !open)} className={cn(iconButton, 'grid lg:hidden')}>
                {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </nav>

          {isMobileMenuOpen && (
            <div ref={menuRef} id="mobile-navigation" className="animate-fade-in absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-border bg-background p-3 text-foreground shadow-float lg:hidden">
              <ul>
                {navItems.map((item, index) => (
                  <li key={item.href} className="border-b border-border last:border-b-0">
                    <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="flex min-h-14 items-center justify-between gap-4 rounded-2xl px-4 font-serif text-xl font-medium tracking-tight hover:bg-muted">
                      <span className="flex items-baseline gap-4">
                        <span className="eyebrow text-secondary">0{index + 1}</span>
                        {item.label}
                      </span>
                      <ArrowUpRight size={18} aria-hidden="true" className="text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-2xl bg-surface p-3">
                <Link href={contactHref} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="brutal-button btn-whatsapp w-full">
                  <WhatsappIcon className="size-5" />
                  Pedir orçamento pelo WhatsApp
                </Link>
                <div className="mt-3 flex items-center justify-between px-2">
                  <span className="text-sm text-muted-foreground">Tema do site</span>
                  <AnimatedThemeToggler aria-label="Alternar tema claro e escuro" variant="circle" className="grid size-11 place-items-center rounded-full bg-background text-foreground [&_svg]:size-5" />
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
