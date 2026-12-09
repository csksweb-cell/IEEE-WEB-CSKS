import React from 'react'

export default function MarqueeStrip({ keywords }) {
  if (!keywords?.length) return null

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-inner">
        <div className="strip-group">
          {keywords.map((word, idx) => (
            <span key={`a-${idx}`}>✦ {word}</span>
          ))}
        </div>
        <div className="strip-group">
          {keywords.map((word, idx) => (
            <span key={`b-${idx}`}>✦ {word}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
