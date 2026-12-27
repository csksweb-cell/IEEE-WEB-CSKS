import React, { useRef } from 'react'
import { CONTACT, NAV_ITEMS, RELATED_LINKS } from '../lib/site'
import { Link } from '../lib/router'
import { logoUrl } from '../lib/media'
import { calm, clamp, useScrollFrame } from '../lib/scroll'
import SocialIcon from './SocialIcon'

export default function Footer({ settings, activePage }) {
  const footerRef = useRef(null)
  const markRef = useRef(null)
  const social = settings?.socialLinks
  const name = settings?.chapterName || 'IEEE Computer Society Kerala Chapter'

  const links = [
    { key: 'linkedin', label: 'LinkedIn', url: social?.linkedin },
    { key: 'instagram', label: 'Instagram', url: social?.instagram },
    { key: 'x', label: 'X (Twitter)', url: social?.x },
    { key: 'youtube', label: 'YouTube', url: social?.youtube },
    { key: 'whatsapp', label: 'WhatsApp channel', url: CONTACT.whatsapp },
  ].filter((item) => item.url)

  useScrollFrame(() => {
    const box = footerRef.current.getBoundingClientRect()
    markRef.current.style.setProperty('--f', calm ? 1 : clamp((window.innerHeight - box.top) / box.height))
  })

  return (
    <footer ref={footerRef}>
      <div className="ft">
        <div className="fl">
          <img src={logoUrl(settings?.logo)} alt={name} />
        </div>
        <nav aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.id} to={item.path} aria-current={activePage === item.id ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="soc">
          {links.map((item) => (
            <a key={item.key} href={item.url} target="_blank" rel="noreferrer" aria-label={item.label}>
              <SocialIcon name={item.key} />
            </a>
          ))}
        </div>
      </div>
      <nav id="rel" aria-label="Related links">
        <span>Related Links</span>
        {RELATED_LINKS.map((item) => (
          <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
            {item.label}
          </a>
        ))}
      </nav>
      <p>©IEEE Computer Society Kerala Chapter. All Rights Reserved</p>
      <div className="mark" aria-hidden="true" ref={markRef}>
        CSKS
      </div>
    </footer>
  )
}
