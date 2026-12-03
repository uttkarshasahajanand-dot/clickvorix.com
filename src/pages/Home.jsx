import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import Magnetic from '../components/Magnetic'
import SectionHead from '../components/SectionHead'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import { TrustBadges, AdBanner, BulletList, Testimonials, StatGrid } from '../components/blocks'
import { O } from '../content/original'
import { X } from '../content/extra'

const H = O.home

function Hero() {
  const h = X.homeHero
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-44">
      <div className="grid-bg absolute inset-0" />
      <div className="orb -left-32 top-10 h-96 w-96 bg-neon-violet/35" />
      <div className="orb -right-24 top-40 h-80 w-80 bg-neon-magenta/25" />
      <div className="orb bottom-0 left-1/2 h-60 w-60 bg-neon-cyan/15" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-10">
          <Reveal>
            <span className="eyebrow mb-6">{H.badge}</span>
            <h1 className="h-display">
              {h.line1} <span className="text-gradient">{h.accent}</span> {h.line2}
            </h1>
            <p className="lead mt-6 max-w-2xl">{h.text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <Link to="/contact" className="btn-primary w-full sm:w-auto">
                  {h.primary} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </Magnetic>
              <Link to="/service" className="btn-ghost">{h.secondary}</Link>
            </div>
            <TrustBadges items={H.trust} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function GrowthEngine() {
  const g = H.growth
  return (
    <section className="section" aria-labelledby="growth-h">
      <div className="container-x">
        <SectionHead id="growth-h" title={g.title} align="center">{g.lead}</SectionHead>
        <AdBanner ad={g.ad} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {g.cards.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06} className="flex">
              <Bento className="flex w-full flex-col !p-0">
                <img src={s.image} alt={s.title} loading="lazy" width="400" height="300" className="aspect-[4/3] w-full object-cover opacity-75" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold text-[#14102a]">{s.title}</h3>
                  <p className="mt-3 text-mist-300">{s.description}</p>
                  <BulletList items={s.features} className="mt-4 flex-1" />
                  <Link to={s.link} className="btn-ghost mt-6 self-start">{O.services.learn} <Icon name="arrow" className="h-4 w-4" /></Link>
                </div>
              </Bento>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  const icons = ['users', 'zap', 'mail']
  return (
    <section className="section" aria-labelledby="why-h">
      <div className="container-x">
        <SectionHead id="why-h" title={H.why.title} align="center">{H.why.lead}</SectionHead>
        <div className="grid gap-4 md:grid-cols-3">
          {X.homeWhy.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <Bento className="h-full text-center">
                <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-neon-violet/40 to-neon-magenta/30 text-[#14102a]">
                  <Icon name={icons[i]} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-semibold text-[#14102a]">{w.title}</h3>
                <p className="mt-3 text-mist-300">{w.desc}</p>
              </Bento>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const icons = ['search', 'compass', 'zap', 'trending']
  return (
    <section className="section" aria-labelledby="process-h">
      <div className="container-x">
        <SectionHead id="process-h" title={H.process.title} align="center">{H.process.lead}</SectionHead>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {X.homeProcess.map((p, i) => (
            <Reveal as="li" key={p.step} delay={i * 0.07} className="list-none">
              <Bento className="h-full">
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-neon-cyan/40 bg-neon-cyan/10 font-display text-sm font-bold text-[#0e7490]">{p.step}</span>
                  <Icon name={icons[i]} className="h-5 w-5 text-mist-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#14102a]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{p.description}</p>
              </Bento>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Engine() {
  return (
    <section className="section" aria-labelledby="engine-h">
      <div className="container-x">
        <SectionHead id="engine-h" title={H.engineHead.title} align="center">{H.engineHead.lead}</SectionHead>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {H.engine.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <Bento className="flex h-full flex-col !p-0">
                <div className="flex-1 p-6">
                  <h3 className="font-display text-lg font-semibold text-[#0e7490]">{e.title}</h3>
                  <p className="mt-3 text-mist-300">{e.description}</p>
                </div>
                <img src={e.image} alt={e.title} loading="lazy" width="300" height="200" className="aspect-[3/2] w-full object-cover opacity-75" onError={(e2) => { e2.currentTarget.style.display = 'none' }} />
              </Bento>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <GrowthEngine />
      <Why />
      <Process />
      <Engine />
      <Testimonials items={H.testimonials} title={H.stories.title} lead={H.stories.lead} />
      <section className="section !pt-0" aria-label="Key results">
        <div className="container-x">
          <StatGrid items={H.stats.map((s) => ({ value: s.number, label: s.label }))} />
        </div>
      </section>
      <CTA title={O.cta.title} text={O.cta.text} primary={{ to: '/contact', label: O.cta.primary }} secondary={{ to: '/service', label: O.cta.secondary }} />
    </>
  )
}
