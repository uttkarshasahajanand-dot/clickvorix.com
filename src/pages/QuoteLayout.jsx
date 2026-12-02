import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import SectionHead from '../components/SectionHead'
import DemoForm from '../components/DemoForm'
import Icon from '../components/Icon'
import CTA from '../components/CTA'
import { BulletList, StatGrid, TitledCards } from '../components/blocks'
import { O } from '../content/original'
import { generalQuoteFields, quoteFieldsFromData } from '../content/formsOriginal'

const pages = { search: O.quoteSearch, social: O.quoteSocial, monetisation: O.quoteMonetisation }
const crumbLabel = { search: 'Search Arbitrage Quote', social: 'Social Media Quote', monetisation: 'Monetisation Quote' }

function General() {
  const g = O.quoteGeneral
  return (
    <>
      <PageHero title={g.title}>
        {g.lead}
      </PageHero>
      <section className="section !pt-4">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Bento className="h-full">
              <h2 className="font-display text-2xl font-semibold text-[#14102a]">{g.includesTitle}</h2>
              <ul className="mt-5 space-y-3">
                {g.includes.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-mist-200"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-[#4d7c0f]" />{t}</li>
                ))}
              </ul>
            </Bento>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <DemoForm fields={generalQuoteFields} submitLabel={g.submit} successTitle="Your request passed validation" />
            <p className="mt-3 text-sm text-mist-300">{g.note}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Platform({ kind }) {
  const q = pages[kind]
  const fields = quoteFieldsFromData(q.fields)
  return (
    <>
      <PageHero eyebrow={q.badge} title={q.title}>
        {q.lead}
      </PageHero>

      <section className="section !pt-4" aria-labelledby="partners-h">
        <div className="container-x">
          <SectionHead id="partners-h" title={q.partnersTitle}>{q.partnersLead}</SectionHead>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {q.partners.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 0.05}>
                <Bento className="h-full">
                  <h3 className="font-display text-xl font-semibold text-[#14102a]">{p.name}</h3>
                  <p className="mt-2 text-mist-300">{p.description}</p>
                  <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#0e7490]">{q.featuresLabel}</p>
                  <BulletList items={p.features} className="mt-3" />
                  <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#0e7490]">{q.benefitsLabel}</p>
                  <BulletList items={p.benefits} className="mt-3" />
                  {p.stats && (
                    <>
                      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#0e7490]">{q.statsLabel}</p>
                      <BulletList items={p.stats} className="mt-3" />
                    </>
                  )}
                  {p.revenue && <p className="mt-5 text-sm font-semibold text-[#4d7c0f]">{p.revenue}</p>}
                </Bento>
              </Reveal>
            ))}
          </div>
          <div className="mt-6"><StatGrid items={q.stats} /></div>
        </div>
      </section>

      {q.strategies && (
        <section className="section" aria-labelledby="fw-h">
          <div className="container-x">
            <SectionHead id="fw-h" title={q.frameworkTitle}>{q.frameworkLead}</SectionHead>
            <div className="grid gap-4 md:grid-cols-2">
              {q.strategies.map((s, i) => (
                <Reveal key={s.title} delay={(i % 2) * 0.05}>
                  <Bento className="h-full">
                    <h3 className="font-display text-xl font-semibold text-[#14102a]">{s.title}</h3>
                    <p className="mt-2 text-mist-300">{s.description}</p>
                    <BulletList items={s.features} />
                  </Bento>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="form-h">
        <div className="container-x max-w-3xl">
          <SectionHead id="form-h" title={q.formTitle} align="center">{q.formLead}</SectionHead>
          <Reveal>
            <DemoForm fields={fields} submitLabel={q.submit} successTitle="Your request passed validation" />
            <p className="mt-3 text-sm text-mist-300">{q.note}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="qwhy-h">
        <div className="container-x">
          <SectionHead id="qwhy-h" title={q.whyTitle} align="center">{q.whyLead}</SectionHead>
          <TitledCards cols="sm:grid-cols-2 lg:grid-cols-4" items={q.why.map((w) => ({ title: w.title, desc: w.description }))} />
        </div>
      </section>

      <CTA title={q.cta.title} text={q.cta.text} primary={{ to: '/contact', label: q.cta.primary }} secondary={{ to: '/contact', label: q.cta.secondary }} />
    </>
  )
}

export default function QuoteLayout({ kind }) {
  return kind === 'general' ? <General /> : <Platform kind={kind} />
}
