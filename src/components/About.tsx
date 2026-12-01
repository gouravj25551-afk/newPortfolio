import { ArrowUpRight } from 'lucide-react'
import { problemSolving, profile, socials } from '../data/site'
import { Section } from './ui/Section'
import { socialIcons } from './ui/Icons'

export function About() {
  return (
    <Section id="about" title="About">
      <ul className="space-y-3 text-sm leading-relaxed text-muted">
        <li className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg" aria-hidden="true" />
          <span>
            <span className="mark">B.Tech in Computer Science &amp; AI</span> at {profile.institution}.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg" aria-hidden="true" />
          <span>
            Currently building{' '}
            <a href="#projects" className="mark hover:decoration-fg">
              Hasino
            </a>{' '}
            (salon discovery &amp; booking), taking it from architecture all the way to deployment.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg" aria-hidden="true" />
          <span>
            <span className="mark">
              {problemSolving.count}
              {problemSolving.countSuffix} problems solved
            </span>{' '}
            across {problemSolving.platforms.join(', ')}.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-fg" aria-hidden="true" />
          <span>
            Exploring <span className="mark">AI</span>: ML fundamentals, LLMs, RAG and the Gemini API, learning the
            maths before wiring an API into a product.
          </span>
        </li>
      </ul>
    </Section>
  )
}

export function Connect() {
  const links = socials.filter((s) => s.href)
  if (links.length === 0) return null

  return (
    <Section id="connect" title="Connect">
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => {
          const Icon = socialIcons[link.id]
          const external = !link.href!.startsWith('mailto:')
          return (
            <li key={link.id}>
              <a
                href={link.href!}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer noopener' : undefined}
                className="btn-solid group"
              >
                <Icon width={13} height={13} />
                {link.label}
                {external && (
                  <ArrowUpRight
                    size={12}
                    className="-ml-1 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                )}
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
