import React, { useRef } from 'react'
import { Link, resolveLink } from '../lib/router'
import { galleryPhoto } from '../lib/media'
import { clamp, ease, mix, progress, useScrollFrame } from '../lib/scroll'
import { Button } from './ui'
import Stats from './Stats'

// The photo arch stands on the left and opens across the whole frame while the section is pinned.
// On small screens it sits under the text and opens upwards.
export default function Hero({ hero, galleryItems, ongoingEvents, statistics }) {
  const sceneRef = useRef(null)
  const windowRef = useRef(null)
  const sayRef = useRef(null)
  const statsRef = useRef(null)

  const photo = galleryPhoto(galleryItems, 'gal-07', 2000)
  const line1 = [hero?.titleLine1, hero?.titleAccent].filter(Boolean).join(' ')
  const line2 = hero?.titleLine2 || ''
  const events = ongoingEvents ?? []

  useScrollFrame(() => {
    const W = window.innerWidth
    const H = window.innerHeight
    const small = W <= 900
    const p = progress(sceneRef.current)
    const open = ease(clamp(p / 0.52))
    const out = clamp(p / 0.22)
    const closing = (v) => mix(v, 0, open)
    const say = sayRef.current

    const width = small ? W * 0.86 : Math.min(W * 0.37, 540)
    const left = small ? W * 0.07 : Math.max(clamp(W * 0.04, 18, 64), W / 2 - 660)
    const top = small ? clamp(((say.offsetTop + say.offsetHeight + 44) / H) * 100, 58, 86) : 17
    const radius = closing(width / 2)

    const win = windowRef.current
    win.style.clipPath = `inset(${closing(top)}% ${closing(W - left - width)}px 0 ${closing(left)}px round ${radius}px ${radius}px 0 0)`
    win.style.setProperty('--b', clamp((p - 0.5) / 0.2))
    if (win.firstElementChild) {
      win.firstElementChild.style.transform = small
        ? `translateY(${(1 - open) * 25}%) scale(${mix(0.9, 1, open)})`
        : `translateX(${closing(((left + width / 2) / W) * 100 - 50)}%) scale(${mix(0.86, 1, open)})`
    }

    say.style.opacity = 1 - out
    say.style.transform = small ? `translateY(${-out * 80}px)` : `translateX(${out * 160}px)`
    say.style.visibility = out === 1 ? 'hidden' : ''

    statsRef.current?.querySelectorAll('dl > div').forEach((el, i) => {
      el.style.setProperty('--o', ease(clamp((p - 0.56 - i * 0.05) / 0.2)))
    })
  })

  return (
    <section className="scene" id="top" ref={sceneRef}>
      <div className="pin">
        <div className="win" ref={windowRef}>
          {photo && <img src={photo} alt="Chapter members gathered at the annual convention" />}
        </div>

        <div className="say" ref={sayRef}>
          {(line1 || line2) && (
            <h1 className={Math.max(line1.length, line2.length) > 14 ? 'long' : undefined}>
              {line1}
              {line1 && line2 && <br />}
              {line2}
            </h1>
          )}
          {hero?.subtitle && <p>{hero.subtitle}</p>}
          <div className="acts">
            {hero?.primaryCtaText && (
              <Button to={resolveLink(hero.primaryCtaLink, '/about')}>{hero.primaryCtaText}</Button>
            )}
            {hero?.secondaryCtaText && (
              <Button outline to={resolveLink(hero.secondaryCtaLink, '/events')}>
                {hero.secondaryCtaText}
              </Button>
            )}
          </div>
          {events.length > 0 && (
            <div className="evl">
              <span className="live">Ongoing Events</span>
              <div>
                {events.slice(0, 2).map((item) => (
                  <Link key={item._id || item.title} to="/ongoing">
                    <b>{item.title}</b>
                    {item.subtitle}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="over" ref={statsRef}>
          <Stats statistics={statistics} />
        </div>
      </div>
    </section>
  )
}
