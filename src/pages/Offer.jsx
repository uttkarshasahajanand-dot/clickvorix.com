import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import SectionHead from '../components/SectionHead'
import Faq from '../components/Faq'
import Icon from '../components/Icon'
import { BulletList } from '../components/blocks'
import { X } from '../content/extra'

const IMG = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=700&fit=crop'

export default function Offer() {
  return (
    <>
      <PageHero title={X.offerHero.title}>
        {X.offerHero.lead}
      </PageHero>

      <section className="section !pt-4" aria-labelledby="get-h">
        <div className="container-x grid items-start gap-6 lg:grid-cols-2">
          <Reveal>
            <Bento className="h-full">
              <h2 id="get-h" className="font-display text-2xl font-semibold text-[#14102a]">What you get</h2>
              <ul className="mt-5 space-y-3">
                {X.offerBullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-mist-200"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-[#4d7c0f]" />{b}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary mt-8">{X.offerHero.cta} <Icon name="arrow" className="h-4 w-4" /></Link>
            </Bento>
          </Reveal>
          <Reveal delay={0.1}>
            <Bento className="!p-0">
              <img src={IMG} alt="Growth Plan" loading="lazy" width="1200" height="700" className="aspect-[12/7] w-full object-cover opacity-80" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            </Bento>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="plans-h">
        <div className="container-x">
          <SectionHead id="plans-h" title="Plans" align="center" />
          <div className="grid gap-4 md:grid-cols-3">
            {X.offerTiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <Bento className="flex h-full flex-col text-center">
                  <h3 className="font-display text-xl font-semibold text-[#14102a]">{t.name}</h3>
                  <p className="text-gradient my-3 font-display text-4xl font-bold">{t.price}</p>
                  <BulletList items={t.items} className="mb-6 flex-1 text-left" />
                  <Link to="/contact" className="btn-primary">Choose {t.name}</Link>
                </Bento>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ofaq-h">
        <div className="container-x max-w-4xl">
          <SectionHead id="ofaq-h" title="FAQ" align="center" />
          <Faq items={X.offerFaqs} idPrefix="offer-faq" />
        </div>
      </section>
    </>
  )
}
