import Image from "next/image"
import { withBasePath } from "@/lib/base-path"
import { cn } from "@/lib/utils"

interface PortraitProps {
  className?: string
  alt?: string
  priority?: boolean
  sizes?: string
}

/**
 * Half-body cutout that spans the full width of its card and sits on the bottom edge,
 * so it reads as rising out of the card. The card starts lower than the photo, letting
 * the head break past its top edge. Uses a trimmed copy of the photo (no side margins).
 */
export function Portrait({ className, alt = "Kayky Zioti, desenvolvedor full-stack", priority = false, sizes = "(min-width: 1024px) 36vw, 90vw" }: PortraitProps) {
  return (
    <div className={cn("relative aspect-[922/1043] overflow-hidden rounded-b-4xl", className)}>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[20%] rounded-t-4xl bg-gradient-to-b from-surface to-muted" />
      <Image
        src={withBasePath("/kaykyzioti-cutout.png")}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
        className="object-contain object-bottom"
      />
    </div>
  )
}
