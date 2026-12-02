import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import Icon from '../components/Icon'
import CTA from '../components/CTA'
import { CardBlock } from '../components/blocks'
import NotFound from './NotFound'
import { O } from '../content/original'

const imageFor = (slug) => {
  const all = [...O.services.cards, ...O.home.growth.cards]
  return all.find((c) => c.link === `/service/${slug}`)?.image
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const d = Object.prototype.hasOwnProperty.call(O.detail, slug) ? O.detail[slug] : null
  if (!d) return <NotFound />
  const img = imageFor(slug)

  return (
    <>
      <PageHero eyebrow={d.badge} title={d.title}>
        {d.lead}
      </PageHero>

      {d.intro && (
        <section className="section !pt-4" aria-label="Introduction">
          <div className="container-x grid gap-6 lg:grid-cols-12 lg:items-center">
            {img && (
              <Reveal className="lg:col-span-5">
                <Bento className="!p-0">
                  <img src={img} alt={`${d.title} illustration`} loading="lazy" width="900" height="600" className="aspect-[3/2] w-full object-cover opacity-80" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                </Bento>
              </Reveal>
            )}
            <Reveal className={img ? 'lg:col-span-7' : 'lg:col-span-12'} delay={0.1}>
              <div className="space-y-4 text-lg leading-relaxed text-mist-300">
                {d.intro.map((p) => <p key={p}>{p}</p>)}
              </div>
              {d.start && (
                <Link to={d.start.to} className="btn-primary mt-8">{d.start.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {d.blocks.map((b, i) => (
        <CardBlock key={`${b.heading}-${i}`} block={b} index={String(i + 1).padStart(2, '0')} id={`blk-${i}`} />
      ))}

      {d.cta && <CTA title={d.cta.title} text={d.cta.text} primary={{ to: d.cta.to, label: d.cta.label }} secondary={null} />}
    </>
  )
}
