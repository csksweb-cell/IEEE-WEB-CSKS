import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { sized } from '../lib/media'
import { getCast } from '../lib/people'
import { arrange, measureHead } from '../lib/poster'
import { clamp, useScrollFrame } from '../lib/scroll'

// Group poster of everyone with a photo in Sanity. Selecting a face shows the name and role.
export default function TeamPoster({ members }) {
  const people = useMemo(() => getCast(members), [members])
  const [heads, setHeads] = useState(null)
  const [size, setSize] = useState([0, 0])
  const [active, setActive] = useState(null)
  const stageRef = useRef(null)
  const titleRef = useRef(null)
  const boxRef = useRef(null)
  const bubbleRef = useRef(null)

  useEffect(() => {
    let current = true
    Promise.all(people.map((p) => measureHead(p.photo))).then((result) => {
      if (current) setHeads(result)
    })
    return () => {
      current = false
    }
  }, [people])

  useLayoutEffect(() => {
    const box = boxRef.current
    const read = () => {
      setSize([box.clientWidth, box.clientHeight])
      setActive(null)
    }
    const observer = new ResizeObserver(read)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest?.('[data-face]')) setActive(null)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  useScrollFrame(() => {
    stageRef.current.style.setProperty('--s', clamp(window.scrollY / (window.innerHeight * 0.8)))
  })

  const places = useMemo(
    () => (heads?.length === people.length ? arrange(size[0], size[1], heads) : []),
    [heads, people, size]
  )
  const ready = places.length > 0
  const person = active === null ? null : people[active]

  // Place the bubble above the face, inside the page and below the heading
  useLayoutEffect(() => {
    const place = places[active]
    const bubble = bubbleRef.current
    if (!place) return
    const width = bubble.offsetWidth
    const left = clamp(place.x - width / 2, 12, size[0] - width - 12)
    const ceiling =
      titleRef.current.getBoundingClientRect().bottom - boxRef.current.getBoundingClientRect().top + 8
    bubble.style.left = `${left}px`
    bubble.style.top = `${Math.max(ceiling, place.top - bubble.offsetHeight - 22)}px`
    bubble.style.setProperty('--tip', `${clamp(place.x - left, 26, width - 26)}px`)
  }, [active, places, size])

  return (
    <section className="stage full crowd" ref={stageRef}>
      <div className="tx">
        <h1 ref={titleRef}>IEEE CS Kerala Chapter Team</h1>
        {people.length > 0 && <p>Select a face to see who it is.</p>}
      </div>
      <div className={ready ? 'cast' : 'cast wait'} ref={boxRef}>
        {people.map((p, i) => (
          <img
            key={p.key}
            src={sized(p.photo, 500)}
            alt=""
            className={[places[i]?.front && 'front', i === active && 'up'].filter(Boolean).join(' ') || undefined}
            style={places[i]?.image}
          />
        ))}
        {ready &&
          people.map((p, i) => (
            <button
              key={p.key}
              type="button"
              data-face=""
              style={places[i].face}
              aria-label={[p.name, p.roles.join(' and ')].filter(Boolean).join(', ')}
              aria-pressed={i === active}
              onClick={() => setActive((now) => (now === i ? null : i))}
            ></button>
          ))}
        <div className={person ? 'bub on' : 'bub'} ref={bubbleRef} role="status">
          {person && (
            <>
              <b>{person.name}</b>
              {person.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
