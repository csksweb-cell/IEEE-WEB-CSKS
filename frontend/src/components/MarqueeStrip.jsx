import React from 'react'

export default function MarqueeStrip({ keywords }) {
  if (!keywords?.length) return null

  const loopItems = [...keywords, ...keywords, ...keywords, ...keywords]

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-inner">
        {loopItems.map((word, idx) => (
          <span key={idx}>✦ {word}</span>
        ))}
      </div>
    </div>
  )
}
