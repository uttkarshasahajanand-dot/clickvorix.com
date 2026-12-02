import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import SectionHead from '../components/SectionHead'
import DemoForm from '../components/DemoForm'
import Icon from '../components/Icon'
import CTA from '../components/CTA'
import { O } from '../content/original'
import { X } from '../content/extra'
import { quickApplyFields } from '../content/formsOriginal'

const c = O.career
const benefitIcons = ['coins', 'sparkles', 'map', 'rocket']

export default function Career() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <PageHero title={c.title}>
        {c.lead}
      </PageHero>

      <section className="section !pt-4" aria-labelledby="why-h">
        <div className="container-x">
          <SectionHead id="why-h" title={c.whyTitle} align="center">{c.whyLead}</SectionHead>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <Bento className="h-full text-center">
                  <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-neon-violet/40 to-neon-magenta/30 text-[#14102a]"><Icon name={benefitIcons[i]} className="h-6 w-6" /></span>
                  <h3 className="font-display text-lg font-semibold text-[#14102a]">{b.title}</h3>
                  <p className="mt-2 text-mist-300">{b.description}</p>
                </Bento>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="roles-h">
        <div className="container-x">
          <SectionHead id="roles-h" title={c.rolesTitle} align="center">{c.rolesLead}</SectionHead>
          <ul className="space-y-4">
            {c.roles.map((r, i) => {
              const isOpen = open === r.title
              return (
                <Reveal as="li" key={r.title} delay={(i % 3) * 0.05} className="list-none">
                  <Bento className={isOpen ? '!border-neon-purple/50' : ''}>
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <span className="chip">{r.department}</span>
                        <h3 className="mt-3 font-display text-xl font-semibold text-[#14102a]">{r.title}</h3>
                        <p className="mt-3 text-mist-300">{r.description}</p>
                      </div>
                      <div className="lg:col-span-4">
                        <h4 className="mb-3 font-sans text-sm font-bold uppercase tracking-widest text-[#14102a]">{c.requirements}</h4>
                        <ul className="space-y-2">
                          {r.requirements.map((n) => (
                            <li key={n} className="flex items-start gap-2 text-sm text-mist-200"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#4d7c0f]" />{n}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col gap-4 lg:col-span-3 lg:items-end">
                        <div className="flex flex-wrap gap-2 lg:justify-end">
                          <span className="chip"><Icon name="pin" className="mr-1 h-3 w-3" />{r.location}</span>
                          <span className="chip">{r.type}</span>
                          <span className="chip"><Icon name="clock" className="mr-1 h-3 w-3" />{r.experience}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 lg:justify-end">
                          <button type="button" aria-expanded={isOpen} aria-controls={`quick-${i}`} onClick={() => setOpen(isOpen ? null : r.title)} className="btn-ghost !px-5 !py-2.5 !text-sm">{c.quick}</button>
                          <Link to="/career/apply" state={{ role: r.title }} className="btn-primary !px-5 !py-2.5 !text-sm">{c.full} <Icon name="arrow" className="h-4 w-4" /></Link>
                        </div>
                      </div>
                    </div>
                    {isOpen && (
                      <div id={`quick-${i}`} className="mt-6 border-t border-[#14102a]/10 pt-6">
                        <h4 className="font-display text-lg font-semibold text-[#14102a]">Apply for {r.title}</h4>
                        <p className="mb-5 mt-1 text-sm text-mist-300">{c.modalLead}</p>
                        <DemoForm key={r.title} fields={quickApplyFields} preset={{ position: r.title }} submitLabel={c.quick} successTitle="Application passed validation" />
                        <button type="button" onClick={() => setOpen(null)} className="btn-ghost mt-4">{c.cancel}</button>
                      </div>
                    )}
                  </Bento>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="hire-h">
        <div className="container-x">
          <SectionHead id="hire-h" title={c.hiringTitle} align="center">{c.hiringLead}</SectionHead>
          <ol className="grid gap-4 md:grid-cols-4">
            {c.hiring.map((s, i) => (
              <Reveal as="li" key={s.step} delay={i * 0.06} className="list-none">
                <Bento className="h-full">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-neon-violet to-neon-magenta font-display text-sm font-bold text-white">{s.step}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#14102a]">{s.title}</h3>
                  <p className="mt-2 text-mist-300">{s.description}</p>
                </Bento>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTA title={X.careerCta.title} text={X.careerCta.text} primary={{ to: '/contact', label: 'Get Started' }} secondary={{ to: '/service', label: 'See Services' }} />
    </>
  )
}
