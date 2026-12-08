import Link from "next/link"
import { whatsappHref } from "@/lib/site"
import { WhatsappIcon } from "@/components/ui/whatsapp-icon"

export function WhatsappFloatingButton({ message }: { message?: string }) {
  return (
    <Link
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir orçamento pelo WhatsApp"
      title="Pedir orçamento pelo WhatsApp"
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-float transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-whatsapp sm:right-6 sm:size-16"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-[pulse-ring_2.6s_ease-out_infinite]" />
      <WhatsappIcon className="relative size-8 sm:size-9" />
    </Link>
  )
}
