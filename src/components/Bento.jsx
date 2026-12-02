import { Link } from 'react-router-dom'

/** Glass bento card with a cursor-following spotlight. Renders a Link when `to` is set. */
export default function Bento({ to, children, className = '', as: As = 'div', ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  if (to) {
    return (
      <Link to={to} onMouseMove={onMove} className={`bento group block ${className}`} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <As onMouseMove={onMove} className={`bento ${className}`} {...rest}>
      {children}
    </As>
  )
}
