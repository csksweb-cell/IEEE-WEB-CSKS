import React from 'react'
import { Linkedin, Instagram, Youtube, Twitter } from 'lucide-react'

export default function Footer({ settings }) {
  const currentYear = new Date().getFullYear()
  const social = settings?.socialLinks

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-bottom">
          <span>
            ©IEEE Computer Society Kerala Chapter. All Rights Reserved
          </span>

          {social && (
            <div className="socials">
              {social.linkedin && (
                <a href={social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
              )}
              {social.x && (
                <a href={social.x} target="_blank" rel="noreferrer" aria-label="X (Twitter)">
                  <Twitter size={20} />
                </a>
              )}
              {social.youtube && (
                <a href={social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <Youtube size={20} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
