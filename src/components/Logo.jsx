import logo from '../assets/arbivana_4.svg'

// Official Arbivana logo, used exactly as supplied. The source file has a lot of empty canvas
// around the artwork, so the image sits inside a clipping box matching the artwork's real
// bounds (x 80.4, y 685.1, 4726.7 x 1031.9 of a 5349 x 2402 canvas). Proportions are preserved
// and the SVG itself is untouched. Its wordmark is black, so it suits the site's light surfaces.
const Logo = ({ className = 'h-8' }) => (
  <span
    role="img"
    aria-label="Arbivana"
    className={`relative block shrink-0 overflow-hidden ${className}`}
    style={{ aspectRatio: '4726.7 / 1031.9' }}
  >
    <img
      src={logo}
      alt=""
      aria-hidden="true"
      draggable="false"
      className="absolute max-w-none select-none"
      style={{ width: '113.16%', left: '-1.701%', top: '-66.39%', height: 'auto' }}
    />
  </span>
)

export default Logo
