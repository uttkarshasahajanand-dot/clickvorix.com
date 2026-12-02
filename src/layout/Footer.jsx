import { Link } from 'react-router-dom'
import { Facebook, Twitter, Linkedin } from 'lucide-react'
import Logo from '../components/Logo'
import Icon from '../components/Icon'
import { O } from '../content/original'

const F = O.footer
const col = 'text-sm text-mist-300 transition hover:text-[#14102a]'
const head = 'mb-4 font-sans text-sm font-bold uppercase tracking-widest text-[#14102a]'

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-[#14102a]/10 bg-white">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="color" size={40} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist-300">{F.blurb}</p>
            <div className="mt-5 flex gap-3">
              {[['Facebook', Facebook], ['Twitter', Twitter], ['LinkedIn', Linkedin]].map(([n, Ic]) => (
                <a key={n} href="#" aria-label={n} className="grid h-10 w-10 place-items-center rounded-full border border-[#14102a]/15 bg-[#14102a]/5 text-mist-300 transition hover:border-neon-cyan/60 hover:text-[#14102a]">
                  <Ic className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h2 className={head}>{F.servicesTitle}</h2>
            <ul className="space-y-3">
              {F.services.map((s) => (
                <li key={s}><Link className={col} to="/service">{s}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Quick links">
            <h2 className={head}>{F.quickTitle}</h2>
            <ul className="space-y-3">
              {F.quick.map((q) => (
                <li key={q.name}><Link className={col} to={q.href}>{q.name}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={head}>{F.contactTitle}</h2>
            <ul className="space-y-3 text-sm text-mist-300">
              <li className="flex items-start gap-2.5">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7490]" />
                <a className="hover:text-[#14102a]" href={`mailto:${F.email}`}>{F.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7490]" />
                <span>{F.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7490]" />
                <span>
                  {F.hours.map((h) => (
                    <span key={h} className="block">{h}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#14102a]/10 pt-6 text-xs text-mist-400 sm:flex-row sm:items-center">
          <p>{F.built}</p>
        </div>
      </div>
    </footer>
  )
}
