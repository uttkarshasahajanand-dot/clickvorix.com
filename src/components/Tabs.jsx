import { useRef, useState } from 'react'
import Icon from './Icon'

/** Accessible tabs with arrow-key navigation. tabs: [{id,label,icon,render()}] */
export default function Tabs({ tabs, label }) {
  const [active, setActive] = useState(tabs[0].id)
  const refs = useRef({})
  const onKey = (e, i) => {
    let n = i
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = tabs.length - 1
    else return
    e.preventDefault()
    setActive(tabs[n].id)
    refs.current[tabs[n].id]?.focus()
  }
  const cur = tabs.find((t) => t.id === active)
  return (
    <div>
      <div role="tablist" aria-label={label} className="glass mb-6 inline-flex max-w-full gap-1 !rounded-full p-1.5">
        {tabs.map((t, i) => {
          const on = t.id === active
          return (
            <button
              key={t.id}
              ref={(el) => (refs.current[t.id] = el)}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition sm:px-6 ${on ? 'bg-gradient-to-r from-neon-violet to-neon-magenta text-white shadow-lg shadow-neon-magenta/30' : 'text-mist-300 hover:text-[#14102a]'}`}
            >
              <Icon name={t.icon} className="h-4 w-4" /> {t.label}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" id={`panel-${cur.id}`} aria-labelledby={`tab-${cur.id}`} tabIndex={0}>
        {cur.render()}
      </div>
    </div>
  )
}
