import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import DemoForm from '../components/DemoForm'
import Faq from '../components/Faq'
import SectionHead from '../components/SectionHead'
import { O } from '../content/original'
import { X } from '../content/extra'
import { contactFieldsOriginal } from '../content/formsOriginal'

const c = O.contact
const icons = { Phone, Email: Mail, Address: MapPin, 'Business Hours': Clock }
const tone = { Phone: 'text-[#4d7c0f]', Email: 'text-[#0e7490]', Address: 'text-[#be185d]', 'Business Hours': 'text-[#7e22ce]' }

export default function Contact() {
  return (
    <>
      <PageHero title={c.title}>
        {c.lead}
      </PageHero>

      <section className="section !pt-4" aria-label="Contact details and form">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            {c.info.map((i) => {
              const Ic = icons[i.title] || Mail
              return (
                <Bento key={i.title}>
                  <Ic className={`mb-3 h-6 w-6 ${tone[i.title] || 'text-[#0e7490]'}`} aria-hidden="true" />
                  <h2 className="font-display text-lg font-semibold text-[#14102a]">{i.title}</h2>
                  {i.details.map((x) => (
                    x.includes('@')
                      ? <a key={x} href={`mailto:${x}`} className="mt-1 block text-[#0e7490] underline underline-offset-4">{x}</a>
                      : <p key={x} className="mt-1 text-mist-200">{x}</p>
                  ))}
                  <p className="mt-2 text-sm text-mist-300">{i.description}</p>
                </Bento>
              )
            })}
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <h2 className="mb-4 font-display text-2xl font-semibold text-[#14102a]">{c.formTitle}</h2>
            <DemoForm fields={contactFieldsOriginal} submitLabel={c.submit} successTitle="Your message passed validation" />
          </Reveal>
        </div>
      </section>

      <section className="section !pt-4" aria-label="Location and follow us">
        <div className="container-x grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Bento className="h-full !p-0">
              <h2 className="p-6 pb-3 font-display text-xl font-semibold text-[#14102a]">{c.findUs.title}</h2>
              <iframe title={c.findUs.mapTitle} src={c.findUs.map} loading="lazy" className="h-72 w-full border-0 sm:h-80" />
            </Bento>
          </Reveal>
          <Reveal className="space-y-4 lg:col-span-5" delay={0.1}>
            <Bento>
              <h2 className="font-display text-lg font-semibold text-[#14102a]">{c.followUs}</h2>
              <div className="mt-4 flex gap-3">
                {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                  <a key={n} href="#" aria-label={n} className="grid h-11 w-11 place-items-center rounded-full border border-[#14102a]/15 bg-[#14102a]/5 text-mist-200 transition hover:border-neon-cyan/60 hover:text-[#14102a]">
                    <Ic className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Bento>
            <Bento>
              <h2 className="font-display text-lg font-semibold text-[#14102a]">{c.quick.title}</h2>
              <p className="mt-2 text-mist-300">{c.quick.text}</p>
            </Bento>
            <Bento>
              <h2 className="font-display text-lg font-semibold text-[#14102a]">{c.free.title}</h2>
              <p className="mt-2 text-mist-300">{c.free.text}</p>
            </Bento>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="cfaq-h">
        <div className="container-x max-w-4xl">
          <SectionHead id="cfaq-h" title={c.faqTitle} align="center" />
          <Faq items={X.contactFaqs} idPrefix="contact-faq" />
        </div>
      </section>
    </>
  )
}
