import React, { useRef } from 'react'
import { calm, clamp, ease, progress, useScrollFrame } from '../lib/scroll'
import { Button } from './ui'

export default function CommunityCta({ settings }) {
  const ref = useRef(null)

  useScrollFrame(() => {
    const c = calm ? 1 : progress(ref.current)
    ref.current.style.setProperty('--c', ease(clamp(c / 0.7)))
    ref.current.style.setProperty('--t', ease(clamp((c - 0.2) / 0.3)))
  })

  return (
    <section className="close-s" id="community" ref={ref}>
      <div className="pin">
        <div className="orb"></div>
        <div className="in">
          <p className="meta">Your seat is waiting</p>
          <h2>
            Come build
            <br />
            the next decade.
          </h2>
          <p>
            Students, professionals, tinkerers and veterans, IEEE CSKC is where the state's computing story keeps getting written. Add your chapter.
          </p>
          {settings?.membershipUrl && <Button to={settings.membershipUrl}>Become a member</Button>}
        </div>
      </div>
    </section>
  )
}
