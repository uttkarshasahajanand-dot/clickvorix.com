import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import CTA from '../components/CTA'
import { AdBanner, BulletList, StatGrid, TitledCards } from '../components/blocks'
import { O } from '../content/original'

const sv = O.services

export default function Services() {
  return (
    <>
      <PageHero eyebrow={sv.badge} title={sv.title}>
        {sv.lead}
      </PageHero>

      <section className="section !pt-4" aria-labelledby="engine-h">
        <div className="container-x">
          <SectionHead id="engine-h" title={sv.engineTitle}>{sv.engineLead}</SectionHead>
          <AdBanner ad={sv.ad} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sv.cards.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.05} className="flex">
                <Bento className="flex w-full flex-col !p-0">
                  <img src={s.image} alt={s.title} loading="lazy" width="400" height="300" className="aspect-[4/3] w-full object-cover opacity-75" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-xl font-semibold text-[#14102a]">{s.title}</h3>
                    <p className="mt-3 text-mist-300">{s.description}</p>
                    <BulletList items={s.features} className="mt-4 flex-1" />
                    <p className="mt-5 text-sm font-semibold text-[#4d7c0f]">{s.price}</p>
                    <Link to={s.link} className="btn-primary mt-4 self-start">{sv.learn} <Icon name="arrow" className="h-4 w-4" /></Link>
                  </div>
                </Bento>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="proc-h">
        <div className="container-x">
          <SectionHead id="proc-h" title={sv.processTitle}>{sv.processLead}</SectionHead>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sv.process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={(i % 3) * 0.06} className="list-none">
                <Bento className="h-full">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-neon-cyan/40 bg-neon-cyan/10 font-display text-sm font-bold text-[#0e7490]">{p.step}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#14102a]">{p.title}</h3>
                  <p className="mt-2 text-mist-300">{p.description}</p>
                </Bento>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="why-h">
        <div className="container-x space-y-8">
          <SectionHead id="why-h" title={sv.whyTitle}>{sv.whyLead}</SectionHead>
          <StatGrid cols="md:grid-cols-3" items={sv.whyStats.map(([value, label]) => ({ value, label }))} />
          <TitledCards cols="md:grid-cols-3" items={sv.whyItems.map((w) => ({ title: w.title, desc: w.desc }))} />
        </div>
      </section>

      <CTA title="Ready to Scale Your Revenue?" text={O.cta.text} primary={{ to: '/contact', label: 'Get Free Growth Audit' }} secondary={{ to: '/quote', label: 'Get Custom Quote' }} />
    </>
  )
}
