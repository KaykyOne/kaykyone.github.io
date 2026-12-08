import { Fragment } from "react"
import { cn } from "@/lib/utils"

type Part = string | { text: string; className?: string }

interface SplitWordsProps {
  parts: Part[]
  className?: string
  /** Index offset so several headlines can share one stagger sequence. */
  start?: number
}

/**
 * Each word rises out of its own mask. Pure CSS (see .split-word in globals.css),
 * so the text is visible without waiting for JavaScript.
 */
export function SplitWords({ parts, className, start = 0 }: SplitWordsProps) {
  let i = start
  return (
    <span className={className}>
      {parts.map((part, p) => {
        const { text, className: partClass } = typeof part === "string" ? { text: part, className: undefined } : part
        return text.split(" ").filter(Boolean).map((word, w) => (
          <Fragment key={`${p}-${w}`}>
            <span className="split-word">
              <span className={cn(partClass)} style={{ "--i": i++ } as React.CSSProperties}>
                {word}
              </span>
            </span>{" "}
          </Fragment>
        ))
      })}
    </span>
  )
}
