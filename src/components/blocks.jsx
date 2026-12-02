import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import Bento from './Bento'
import SectionHead from './SectionHead'
import Icon from './Icon'

// Content blocks built only from this site's existing components and classes.

export function TrustBadges({ items }) {
  return (
    <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist-300" aria-label="Trust indicators">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-[#4d7c0f]" />{t}</li>
      ))}
    </ul>
  )
}

export function AdBanner({ ad }) {
  return (
    <Reveal className="mb-10">
      <div className="glass relative overflow-hidden">
        <Link to={ad.href} aria-label={ad.title}>
          <img src={ad.image} alt={ad.title} loading="lazy" width="1200" height="300" className="aspect-[4/1] min-h-[7rem] w-full object-cover opacity-70" onError={(e) => { e.currentTarget.style.display = 'none' }} />
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
          <div>
            <p className="font-display text-base font-semibold text-[#14102a]">{ad.title}</p>
            <p className="text-xs text-mist-400">{ad.note}</p>
          </div>
          <Link to={ad.href} className="btn-ghost">{ad.label} <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
      </div>
    </Reveal>
  )
}

export function Stars({ n = 5 }) {
  return (
    <div className="flex gap-1 text-[#4d7c0f]" role="img" aria-label={`${n} out of 5`}>
      {Array.from({ length: n }).map((_, k) => <Icon key={k} name="sparkles" className="h-4 w-4" />)}
    </div>
  )
}

export function Testimonials({ items, eyebrow, title, lead, id = 'testi-h' }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container-x">
        <SectionHead id={id} eyebrow={eyebrow} title={title}>{lead}</SectionHead>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <Bento className="flex h-full flex-col">
                <Stars n={t.rating || 5} />
                <p className="mt-4 flex-1 text-mist-200">"{t.content}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#14102a]/10 pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-neon-violet to-neon-magenta font-display font-bold text-white" aria-hidden="true">{t.name.charAt(0)}</span>
                  <div>
                    <p className="text-sm font-semibold text-[#14102a]">{t.name}</p>
                    <p className="text-xs text-mist-300">{t.role}, {t.company}</p>
                  </div>
                </div>
              </Bento>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BulletList({ items, className = 'mt-4' }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm text-mist-200"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#4d7c0f]" />{b}</li>
      ))}
    </ul>
  )
}

export function StatGrid({ items, cols = 'md:grid-cols-4' }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.05}>
          <Bento className="h-full text-center">
            <p className="text-gradient font-display text-3xl font-bold sm:text-4xl">{s.value}</p>
            <p className="mt-2 text-sm text-mist-300">{s.label}</p>
          </Bento>
        </Reveal>
      ))}
    </div>
  )
}

export function TitledCards({ items, cols = 'sm:grid-cols-2 lg:grid-cols-3', icon = 'sparkles' }) {
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map((c, i) => (
        <Reveal key={c.title} delay={(i % 3) * 0.05}>
          <Bento className="h-full">
            <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-neon-violet/40 to-neon-magenta/30 text-[#14102a]"><Icon name={icon} className="h-5 w-5" /></span>
            <h3 className="font-display text-lg font-semibold text-[#14102a]">{c.title}</h3>
            {c.desc && <p className="mt-2 text-mist-300">{c.desc}</p>}
          </Bento>
        </Reveal>
      ))}
    </div>
  )
}

// Generic section: heading, optional lead, grid of cards (title, desc, bullets, image)
export function CardBlock({ block, index, id }) {
  return (
    <section className="section" aria-labelledby={block.heading ? id : undefined} aria-label={block.heading ? undefined : 'Overview'}>
      <div className="container-x">
        {block.heading ? <SectionHead id={id} eyebrow={block.label} title={block.heading}>{block.lead}</SectionHead> : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {block.cards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.05}>
              <Bento className="h-full !p-0">
                {c.img && <img src={c.img} alt={c.title} loading="lazy" width="800" height="560" className="aspect-[10/7] w-full object-cover opacity-75" onError={(e) => { e.currentTarget.style.display = 'none' }} />}
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-lg font-semibold text-[#14102a]">{c.title}</h3>
                  {c.desc && <p className="mt-2 text-mist-300">{c.desc}</p>}
                  {c.bullets && <BulletList items={c.bullets} />}
                </div>
              </Bento>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
