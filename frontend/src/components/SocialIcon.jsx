import React from 'react'
import { Linkedin, Instagram, Youtube } from 'lucide-react'

const LUCIDE = { linkedin: Linkedin, instagram: Instagram, youtube: Youtube }

const PATHS = {
  x: ['M4 4l11.7 16H20L8.3 4zM4 20l6.8-7.5M20 4l-6.7 7.4'],
  whatsapp: [
    'M7.9 20A9 9 0 1 0 4 16.1L2 22Z',
    'M9 8.5c0 3.5 3 6.5 6.5 6.5v-2l-2-1-1 1a5 5 0 0 1-1.5-1.5l1-1-1-2z',
  ],
}

export default function SocialIcon({ name }) {
  const Icon = LUCIDE[name]
  if (Icon) return <Icon className="i" aria-hidden="true" />
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
