import React, { useRef } from 'react'
import { Menu } from 'lucide-react'
import { NAV_ITEMS } from '../lib/site'
import { Link } from '../lib/router'
import { logoUrl } from '../lib/media'
import { clamp, useScrollFrame } from '../lib/scroll'

export default function Navbar({ settings, activePage, onOpenMenu }) {
  const barRef = useRef(null)
  const name = settings?.chapterName || 'IEEE Computer Society Kerala Chapter'

  useScrollFrame(() => {
    const total = document.documentElement.scrollHeight - window.innerHeight
    barRef.current.style.setProperty('--p', clamp(window.scrollY / Math.max(1, total)))
  })

  return (
    <header>
      <Link className="brand" to="/">
        <img src={logoUrl(settings?.logo)} alt={name} />
      </Link>
      <nav aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => (
          <Link key={item.id} to={item.path} aria-current={activePage === item.id ? 'page' : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
      <button type="button" id="burger" aria-label="Open navigation menu" onClick={onOpenMenu}>
        <Menu className="i" aria-hidden="true" />
      </button>
      <b id="bar" ref={barRef}></b>
    </header>
  )
}
