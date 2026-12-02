import Icon from './Icon'

function Row({ words, dup }) {
  return (
    <ul
      className={`${dup ? 'marquee-dup ' : ''}flex shrink-0 items-center gap-10 pr-10`}
      aria-hidden={dup ? 'true' : undefined}
    >
      {words.map((w) => (
        <li key={w} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-[#14102a]/80 sm:text-2xl">
          {w}
          <Icon name="sparkles" className="h-4 w-4 text-[#4d7c0f]" />
        </li>
      ))}
    </ul>
  )
}

export default function Marquee({ words }) {
  return (
    <div className="marquee relative overflow-hidden border-y border-[#14102a]/10 bg-[#14102a]/[0.03] py-5" role="region" aria-label="What we do">
      <div className="marquee-track flex">
        <Row words={words} />
        <Row words={words} dup />
      </div>
    </div>
  )
}
