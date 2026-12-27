import React, { useRef, useState } from 'react'
import { Terminal, Zap, Users, TrendingUp, Globe } from 'lucide-react'
import { galleryPhoto } from '../lib/media'
import { clamp, progress, scrollToY, useScrollFrame } from '../lib/scroll'
import { Reveal } from './ui'

const ICON_MAP = {
  code: Terminal,
  zap: Zap,
  users: Users,
  growth: TrendingUp,
  globe: Globe,
}

const PHOTOS = ['gal-01', 'gal-02', 'gal-03', 'gal-05', 'gal-06']

const cleanTitle = (text) => (text || '').replace(/distinguished lectures/gi, 'Networking')
const cleanText = (text) => cleanTitle(text).replace(/\s*[—–-]\s*/g, ' ')

// "01 — LEARN" becomes "Learn"
const cleanTag = (tag) => {
  const word = (tag || '').replace(/\s*[—–-]\s*/g, ' ').replace(/^\d+\s*/, '').trim().toLowerCase()
  return word.charAt(0).toUpperCase() + word.slice(1)
}

export default function Pillars({ pillars, galleryItems }) {
  const ref = useRef(null)
  const listRef = useRef(null)
  const [active, setActive] = useState(0)
  const list = pillars ?? []
  const count = list.length

  useScrollFrame(() => {
    if (!ref.current) return
    const at = progress(ref.current) * count
    setActive(Math.min(count - 1, Math.floor(at)))
    ;[...listRef.current.children].forEach((li, i) => li.style.setProperty('--l', clamp(at - i)))
  })

  if (!count) return null

  const goTo = (i) => {
    const box = ref.current.getBoundingClientRect()
    scrollToY(box.top + window.scrollY + ((box.height - window.innerHeight) * (i + 0.5)) / count)
  }

  return (
    <>
      <section className="sheet w lead" id="work">
        <Reveal className="in stagehead">
          <h2>Built for every stage of the journey.</h2>
          <p>
            Whether you are writing your first line of code at eighteen or leading an engineering org at forty, there is a room here with your name on it.
          </p>
        </Reveal>
      </section>

      <section className="steps" ref={ref} style={{ '--n': count }}>
        <div className="pin">
          <ol ref={listRef}>
            {list.map((pillar, i) => (
              <li key={pillar._id || pillar.tag} aria-current={i === active ? 'step' : undefined}>
                <h3>
                  <button type="button" onClick={() => goTo(i)}>
                    {cleanTitle(pillar.title)}
                  </button>
                </h3>
                <div className="ds">
                  <p>{cleanText(pillar.description)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="view" data-v={list[active]?.variant || 'glass'}>
            <div className="arch">
              {list.map((pillar, i) => {
                const Icon = ICON_MAP[pillar.icon] || Terminal
                const photo = galleryPhoto(galleryItems, PHOTOS[i % PHOTOS.length], 1200)
                const tag = cleanTag(pillar.tag)
                return (
                  <figure key={pillar._id || pillar.tag} className={i <= active ? 'on' : undefined}>
                    {photo && <img src={photo} alt="" />}
                    <figcaption>
                      <Icon className="i" aria-hidden="true" />
                      {tag}
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
