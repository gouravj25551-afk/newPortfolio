import { skillCategories } from '../data/site'
import { Section } from './ui/Section'

export function Skills() {
  return (
    <Section id="skills" title="Skills" flush>
      <dl>
        {skillCategories.map((cat) => (
          <div
            key={cat.id}
            className="grid gap-2 border-b border-line px-5 py-3.5 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-4 sm:px-8"
          >
            <dt className="label pt-1.5">{cat.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {cat.skills.map((s) => (
                  <li key={s} className="chip transition-colors hover:border-faint hover:text-fg">
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
