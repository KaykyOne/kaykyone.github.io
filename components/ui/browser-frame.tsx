import { cn } from "@/lib/utils"

interface BrowserFrameProps {
  /** Short address or product label shown in the address bar. */
  label: string
  children: React.ReactNode
  className?: string
}

/** Minimal browser chrome so wide screenshots read as live products instead of cropped images. */
export function BrowserFrame({ label, children, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-black/10 bg-[#1b1219] shadow-[0_30px_60px_-28px_rgba(26,6,21,0.65)] ring-1 ring-white/5",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-3.5 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-full bg-white/[0.07] px-4 py-1 font-mono text-[0.65rem] text-white/60">
          {label}
        </span>
        <span aria-hidden="true" className="w-[2.6rem]" />
      </div>
      {children}
    </div>
  )
}
