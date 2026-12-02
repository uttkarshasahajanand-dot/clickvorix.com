import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, accent, children, crumbs, actions }) {
  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40">
      <div className="grid-bg absolute inset-0" />
      <div className="orb -right-20 top-0 h-80 w-80 bg-neon-violet/30" />
      <div className="orb -left-24 top-40 h-64 w-64 bg-neon-magenta/20" />
      <div className="container-x relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist-300">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.to ? <Link to={c.to} className="hover:text-[#14102a]">{c.label}</Link> : <span aria-current="page" className="text-[#14102a]">{c.label}</span>}
                  {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal>
          {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
          <h1 className="h-display max-w-4xl">
            {title} {accent && <span className="text-gradient">{accent}</span>}
          </h1>
          {children && <p className="lead mt-6 max-w-2xl">{children}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </Reveal>
      </div>
    </section>
  )
}
