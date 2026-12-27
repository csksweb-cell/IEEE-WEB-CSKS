import React from 'react'

// Two identical halves, so the loop has no visible seam
export default function MarqueeStrip({ keywords }) {
  if (!keywords?.length) return null

  return (
    <div className="tick" aria-hidden="true">
      <div>
        {Array.from({ length: 6 }, (_, copy) =>
          keywords.map((word, idx) => <span key={`${copy}-${idx}`}>{word}</span>)
        )}
      </div>
    </div>
  )
}
