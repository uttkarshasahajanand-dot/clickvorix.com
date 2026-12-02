import Reveal from './Reveal'

export default function SectionHead({ eyebrow, title, children, align = 'left', id }) {
  const center = align === 'center'
  return (
    <Reveal className={`mb-10 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 id={id} className="h-section">{title}</h2>
      {children && <p className="lead mt-4">{children}</p>}
    </Reveal>
  )
}
