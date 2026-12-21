import { useState } from 'react'

export default function PromoBanner() {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard.writeText('SKILLME10').then(() => setCopied(true))

  return (
    <div className="ad">
      <div>
        <span className="ad-tag">⚡ MEGA SALE</span>
        <h2>Flat <em>10% OFF</em></h2>
        <p>On everything in your cart</p>
        <button className="ad-code" onClick={copy}>
          SKILLME10 <span>{copied ? 'Copied ✓' : 'Tap to copy'}</span>
        </button>
      </div>
      <div className="ad-art" aria-hidden="true">🛍️</div>
    </div>
  )
}
