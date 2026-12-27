import React, { useRef } from 'react'
import { sized } from '../lib/media'
import { progress, useScrollFrame } from '../lib/scroll'
import { Button } from './ui'

// Home page strip: scrolling down moves the photos sideways. On small screens it is swiped.
export default function GalleryRail({ items }) {
  const railRef = useRef(null)
  const trackRef = useRef(null)
  const photos = (items ?? []).filter((item) => item.image)

  useScrollFrame(() => {
    const rail = railRef.current
    if (!rail) return
    if (window.innerWidth <= 900) {
      rail.style.height = ''
      return
    }
    const travel = Math.max(0, trackRef.current.scrollWidth - window.innerWidth)
    rail.style.height = `${travel + window.innerHeight}px`
    const q = travel ? progress(rail) : 0
    trackRef.current.style.transform = `translate3d(${-q * travel}px,0,0)`
    rail.style.setProperty('--q', q)
  })

  if (!photos.length) return null

  return (
    <section className="rail" ref={railRef}>
      <div className="pin">
        <div className="hd">
          <h2>Every story, together.</h2>
          <Button to="/gallery">Gallery</Button>
        </div>
        <div className="track" ref={trackRef}>
          {photos.map((item) => (
            <figure key={item._id || item.title}>
              <img src={sized(item.image, 1100)} alt={item.title || ''} />
              {item.category && <figcaption className="c">{item.category}</figcaption>}
            </figure>
          ))}
        </div>
        <div className="line">
          <i></i>
        </div>
      </div>
    </section>
  )
}
