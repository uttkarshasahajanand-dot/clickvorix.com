import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Icon from './Icon'

export default function Faq({ items, idPrefix = 'faq' }) {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className={`glass overflow-hidden !rounded-2xl transition-colors ${isOpen ? '!border-neon-purple/50' : ''}`}>
            <h3 className="!font-sans !tracking-normal">
              <button
                type="button"
                id={`${idPrefix}-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#14102a] sm:px-6 sm:text-lg"
              >
                {it.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#14102a]/15 transition-transform duration-300 ${isOpen ? 'rotate-45 bg-neon-magenta/20' : ''}`}>
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${idPrefix}-panel-${i}`}
                  role="region"
                  aria-labelledby={`${idPrefix}-btn-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 leading-relaxed text-mist-300 sm:px-6">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
