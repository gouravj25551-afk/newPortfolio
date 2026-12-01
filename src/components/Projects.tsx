import { ArrowUpRight, Search, Star } from 'lucide-react'
import { projects, socials, type Project } from '../data/site'
import { GithubIcon } from './ui/BrandIcons'
import { Section } from './ui/Section'

/** A drawn-in-CSS preview of the Hasino booking screen, so the card has a visual without a screenshot. */
function HasinoPreview() {
  const slots = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30']

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-line bg-subtle p-3 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:12px_12px]"
    >
      <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-4 flex-1 rounded bg-subtle" />
        </div>
        <div className="space-y-3 p-3">
          <div className="flex items-center gap-2 rounded-md border border-line px-2 py-1.5 text-[10px] text-faint">
            <Search size={11} /> Salons near you
          </div>
          <div className="grid grid-cols-2 gap-2">
            {['Studio Nine', 'The Barber Co.'].map((name, i) => (
              <div key={name} className="rounded-md border border-line p-2">
                <div className={`mb-2 h-10 rounded ${i === 0 ? 'bg-gradient-to-br from-rose-200 to-amber-100 dark:from-rose-900/60 dark:to-amber-900/40' : 'bg-gradient-to-br from-sky-200 to-indigo-100 dark:from-sky-900/60 dark:to-indigo-900/40'}`} />
                <p className="text-[10px] font-medium text-fg">{name}</p>
                <p className="flex items-center gap-0.5 text-[9px] text-faint">
                  <Star size={8} className="fill-current" /> 4.{8 - i} · 2 chairs free
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {slots.map((s, i) => (
              <span
                key={s}
                className={`rounded border py-1 text-center font-mono text-[9px] ${
                  i === 2 ? 'border-solid bg-solid text-on-solid' : i === 4 ? 'border-line text-faint line-through' : 'border-line text-muted'
                }`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="grid gap-6 px-5 py-6 sm:grid-cols-[1.05fr_1fr] sm:items-center sm:px-8">
      <HasinoPreview />
      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold">{project.name}</h3>
          {project.badge && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-faint uppercase">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-amber-500" />
              </span>
              Building
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-faint">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" className="btn-solid">
              Live <ArrowUpRight size={13} />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer noopener" className="btn-ghost">
              <GithubIcon width={13} height={13} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const github = socials.find((s) => s.id === 'github')?.href

  return (
    <Section id="projects" title="Projects" flush>
      <div className="divide-y divide-line">
        {projects.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </div>
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer noopener"
          className="group flex items-center justify-center gap-1.5 border-t border-line py-4 text-xs text-muted transition-colors hover:bg-subtle/60 hover:text-fg"
        >
          More on GitHub
          <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </Section>
  )
}
