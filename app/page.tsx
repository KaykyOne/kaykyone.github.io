import { Header } from "@/components/portfolio/header"
import { Hero } from "@/components/portfolio/hero"
import { Services } from "@/components/portfolio/services"
import { Projects } from "@/components/portfolio/projects"
import { About } from "@/components/portfolio/about"
import { Testimonials } from "@/components/portfolio/testimonials"
import { ClientsGlobe } from "@/components/portfolio/clients-globe"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"
import { WhatsappFloatingButton } from "@/components/portfolio/whatsapp-floating-button"

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="min-h-screen bg-background text-foreground">
        <Hero />
        <Projects />
        <Services />
        <Testimonials />
        <ClientsGlobe />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsappFloatingButton />
    </>
  )
}
