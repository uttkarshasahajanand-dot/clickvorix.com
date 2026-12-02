// Brand logo: the designer-provided SVG artwork (/image/clickvorix-logo.svg and /image/clickvorix-mark.svg).
// Both files are tightly cropped copies of public/image/4.Clickvorix.svg; the artwork and colours are untouched.
const LOGO_RATIO = 5085 / 1202

/** The symbol only (square). size = height in px. */
export function LogoMark({ size = 40, className = '' }) {
  return (
    <img
      src="/image/clickvorix-mark.svg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`block max-w-none ${className}`}
      decoding="async"
    />
  )
}

/**
 * The full logo as designed (violet symbol, black wordmark). The pages are white, so no plate is needed.
 * size = reference height in px (the logo is drawn size * 1.15 tall; width follows the aspect ratio).
 * The variant prop is accepted for compatibility but does not change anything.
 */
export default function Logo({ size = 40, className = '' }) {
  const height = Math.round(size * 1.15)
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="/image/clickvorix-logo.svg"
        alt="Clickvorix"
        width={Math.round(height * LOGO_RATIO)}
        height={height}
        className="block w-auto max-w-none"
        style={{ height }}
        decoding="async"
      />
    </span>
  )
}
