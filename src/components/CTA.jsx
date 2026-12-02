import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import Magnetic from './Magnetic'
import Icon from './Icon'

export default function CTA({
  title = 'Ready to turn attention into customers?',
  text = 'Book a free growth audit. We will look at your offer, traffic and tracking, and show you where the biggest opportunities are.',
  primary = { to: '/quote', label: 'Get a free growth audit' },
  secondary = { to: '/contact', label: 'Talk to us' },
}) {
  return (
    <section className="section" aria-label="Call to action">
      <div className="container-x">
        <Reveal>
          <div className="glass-strong relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="orb -left-20 -top-20 h-72 w-72 bg-neon-violet/40" />
            <div className="orb -bottom-24 -right-16 h-72 w-72 bg-neon-magenta/30" />
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative">
              <h2 className="h-section mx-auto max-w-3xl">{title}</h2>
              <p className="lead mx-auto mt-4 max-w-2xl">{text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Magnetic>
                  <Link to={primary.to} className="btn-primary">
                    {primary.label} <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </Magnetic>
                {secondary && (
                  <Link to={secondary.to} className="btn-ghost">{secondary.label}</Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
