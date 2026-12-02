import { Link } from 'react-router-dom'
import { ExternalLink, Sparkle } from 'lucide-react'
import { Photo } from './ui'

// Banner slot. Internal hrefs use the router; the whole image is a link too.
const AdBanner = ({ title = 'Sponsored', image, href = '/offer', label = 'Learn More', onClick }) => (
  <div className="w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
    {image && (
      <Link to={href} onClick={onClick} className="relative block" tabIndex={-1} aria-hidden="true">
        <Photo src={image} alt={title} initial={title} className="h-32 w-full object-cover" width="1200" height="300" />
        <span className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent" />
      </Link>
    )}
    <div className="flex items-center justify-between gap-4 p-4">
      <div>
        <div className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-muted">
          <Sparkle className="h-3 w-3 text-coral-deep" aria-hidden="true" /> {title}
        </div>
        <div className="text-sm text-body">Ad space — 300x250</div>
      </div>
      <Link to={href} onClick={onClick} className="inline-flex flex-none items-center text-sm font-semibold text-coral-deep hover:underline">
        {label}
        <ExternalLink className="ml-1 h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </div>
)

export default AdBanner
