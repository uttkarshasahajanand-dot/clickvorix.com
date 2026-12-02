import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Bento from '../components/Bento'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import CTA from '../components/CTA'
import { AdBanner, Testimonials } from '../components/blocks'
import { O } from '../content/original'

const A = O.about
const TEAM_IMG = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop'
const valueIcons = ['target', 'chart', 'sparkles', 'eye']
const areaIcons = ['search', 'gauge', 'compass']

// Bold the two phrases the original emphasised.
function Emph({ text, phrase }) {
  const i = text.indexOf(phrase)
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}<strong className="font-semibold text-[#14102a]">{phrase}</strong>{text.slice(i + phrase.length)}
    </>
  )
}

export default function About() {
  return (
    <>
      <PageHero eyebrow={A.badge} title={A.title}>
        {A.lead}
      </PageHero>

      <section className="section !pt-4" aria-labelledby="who-h">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 id="who-h" className="h-section mb-6">{A.whoTitle}</h2>
            <p className="lead mb-5"><Emph text={A.who1} phrase="performance-driven digital marketing agency" /></p>
            <p className="lead mb-8"><Emph text={A.who2} phrase="certified digital marketing experts" /></p>
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {A.stats.map(([n, l]) => (
                <div key={l} className="glass p-4 text-center">
                  <dt className="text-gradient font-display text-2xl font-bold">{n}</dt>
                  <dd className="mt-1 text-xs text-mist-300">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <Bento className="!p-0">
                <img src={TEAM_IMG} alt="Our Digital Marketing Team" loading="lazy" width="600" height="400" className="aspect-[3/2] w-full object-cover opacity-80" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              </Bento>
              <div className="glass-strong absolute -bottom-5 left-4 !rounded-2xl px-4 py-3 sm:left-6">
                <p className="font-display text-lg font-bold text-[#4d7c0f]">{A.roas.value}</p>
                <p className="text-xs text-mist-300">{A.roas.label}</p>
              </div>
              <div className="glass-strong absolute -top-5 right-4 !rounded-2xl px-4 py-3 sm:right-6">
                <p className="font-display text-lg font-bold text-[#0e7490]">{A.revenue.value}</p>
                <p className="text-xs text-mist-300">{A.revenue.label}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="values-h">
        <div className="container-x">
          <SectionHead id="values-h" title={A.valuesTitle} align="center">{A.valuesLead}</SectionHead>
          <AdBanner ad={{ ...O.home.growth.ad, title: 'Partner Offer', href: '#' }} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {A.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <Bento className="h-full text-center">
                  <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-neon-violet/40 to-neon-magenta/30 text-[#14102a]"><Icon name={valueIcons[i]} className="h-6 w-6" /></span>
                  <h3 className="font-display text-lg font-semibold text-[#14102a]">{v.title}</h3>
                  <p className="mt-2 text-mist-300">{v.description}</p>
                </Bento>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Mission and vision">
        <div className="container-x grid gap-4 lg:grid-cols-2">
          {[A.mission, A.vision].map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1}>
              <Bento className={`h-full bg-gradient-to-br ${i === 0 ? 'from-neon-violet/20 to-neon-magenta/10' : 'from-neon-cyan/15 to-neon-violet/10'}`}>
                <Icon name={i === 0 ? 'target' : 'eye'} className="mb-4 h-8 w-8 text-[#4d7c0f]" />
                <h2 className="font-display text-3xl font-bold text-[#14102a]">{m.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-mist-200">{m.pre} <strong className="font-semibold text-[#14102a]">{m.em}</strong>{m.post.startsWith(',') ? '' : ' '}{m.post}</p>
              </Bento>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="team-h">
        <div className="container-x">
          <SectionHead id="team-h" title={A.teamTitle} align="center">{A.teamLead}</SectionHead>
          <div className="grid gap-4 md:grid-cols-3">
            {A.team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <Bento className="h-full text-center">
                  <img src={m.image} alt={m.name} loading="lazy" width="300" height="300" className="mx-auto mb-5 h-28 w-28 rounded-full border border-[#14102a]/15 object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                  <h3 className="font-display text-xl font-semibold text-[#14102a]">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#be185d]">{m.role}</p>
                  <p className="mt-1 text-sm font-semibold text-[#0e7490]">{m.expertise}</p>
                  <p className="mt-3 text-mist-300">{m.description}</p>
                </Bento>
              </Reveal>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {A.areas.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <Bento className="h-full">
                  <Icon name={areaIcons[i]} className="mb-3 h-6 w-6 text-[#0e7490]" />
                  <h3 className="font-display text-lg font-semibold text-[#14102a]">{a.title}</h3>
                  <p className="mt-2 text-mist-300">{a.desc}</p>
                </Bento>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ach-h">
        <div className="container-x">
          <SectionHead id="ach-h" title={A.achievementsTitle} align="center">{A.achievementsLead}</SectionHead>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {A.achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <Bento className="h-full text-center">
                  <h3 className="text-gradient font-display text-xl font-bold">{a.title}</h3>
                  <p className="mt-3 text-mist-300">{a.description}</p>
                </Bento>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials items={A.testimonials} title={A.testimonialsTitle} id="about-testi-h" />

      <CTA title="Ready to Scale Your Business?" text={O.cta.text} primary={{ to: '/contact', label: O.cta.primary }} secondary={{ to: '/service', label: O.cta.secondary }} />
    </>
  )
}
