import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Logo from '../components/Logo'
import Icon from '../components/Icon'
import { nav } from '../brand'
import { services } from '../content/services'

const isActive = (to, path) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`))

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const drawerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const f = drawerRef.current.querySelectorAll('a[href], button:not([disabled])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    drawerRef.current?.querySelector('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-6 ${scrolled ? 'border-[#14102a]/15 bg-white/90 shadow-[0_10px_50px_-15px_rgba(139,92,246,0.5)]' : 'border-[#14102a]/10 bg-white/70'}`}
      >
        <Link to="/" aria-label="Clickvorix, home" className="rounded-full">
          <Logo variant="color" size={34} />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = isActive(item.to, pathname)
              return (
                <li key={item.to} className="group relative">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={`relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? 'text-[#14102a]' : 'text-mist-300 hover:text-[#14102a]'}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-[#14102a]/15 bg-gradient-to-r from-neon-violet/40 to-neon-magenta/30"
                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="inline-flex items-center gap-1">
                      {item.label}
                      {item.children && <Icon name="chevron" className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}
                    </span>
                  </NavLink>
                  {item.children && (
                    <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="glass-strong !rounded-2xl p-2">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link to={`/service/${s.slug}`} className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-[#14102a]/5">
                              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#14102a]/10 text-[#0e7490]">
                                <Icon name={s.icon} className="h-4 w-4" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-[#14102a]">{s.title}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/quote" className="btn-primary hidden !px-5 !py-2.5 !text-sm sm:inline-flex">Get Quote</Link>
          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#14102a]/15 bg-[#14102a]/5 text-[#14102a] lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="glass-strong fixed bottom-3 right-3 top-3 z-50 flex w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-y-auto !rounded-3xl p-5 lg:hidden"
              initial={reduce ? { opacity: 0 } : { x: '110%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '110%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-6 flex items-center justify-between">
                <Logo variant="color" size={30} />
                <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-[#14102a]/15 text-[#14102a]">
                  <Icon name="close" className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {nav.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-lg font-semibold ${isActive(item.to, pathname) ? 'bg-gradient-to-r from-neon-violet/30 to-neon-magenta/20 text-[#14102a]' : 'text-mist-200 hover:bg-[#14102a]/5'}`}
                      >
                        {item.label}
                      </NavLink>
                      {item.children && (
                        <ul className="mb-2 ml-4 mt-1 space-y-0.5 border-l border-[#14102a]/10 pl-3">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link to={`/service/${s.slug}`} className="block rounded-lg px-3 py-2 text-sm text-mist-300 hover:text-[#14102a]">{s.title}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <Link to="/quote" className="btn-primary mt-auto w-full">Get Quote</Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
