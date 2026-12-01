import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
  /** Drop the inner padding for sections whose rows run edge to edge. */
  flush?: boolean
}

/** One ruled band of the page: a title row, then its content. */
export function Section({ id, title, children, flush = false }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <h2 id={`${id}-title`} className="px-5 py-4 text-lg font-semibold sm:px-8">
        {title}
      </h2>
      <Reveal y={12} className={`border-t border-line ${flush ? '' : 'px-5 py-5 sm:px-8'}`}>
        {children}
      </Reveal>
    </section>
  )
}
