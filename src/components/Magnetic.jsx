import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Wrapper that nudges its child toward the cursor (disabled for reduced motion). */
export default function Magnetic({ children, strength = 0.25, className = 'inline-block' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const move = (e) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)'
  }
  return (
    <span
      ref={ref}
      onMouseMove={move}
      onMouseLeave={reset}
      className={className}
      style={{ transition: 'transform 0.25s cubic-bezier(.22,1,.36,1)' }}
    >
      {children}
    </span>
  )
}
