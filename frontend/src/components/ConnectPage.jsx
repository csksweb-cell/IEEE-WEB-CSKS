import React from 'react'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT } from '../lib/site'
import { galleryPhoto } from '../lib/media'
import { Button, Reveal, Stage } from './ui'

// There is no mail server behind the site, so the form hands the message to the visitor's email app
function openEmail(e) {
  e.preventDefault()
  const form = new FormData(e.currentTarget)
  const subject = encodeURIComponent(form.get('subject'))
  const body = encodeURIComponent(`${form.get('message')}\n\n${form.get('name')}\n${form.get('email')}`)
  window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
}

export default function ConnectPage({ settings, galleryItems }) {
  return (
    <>
      <Stage
        title="Get in touch"
        sub="Questions, ideas or a session for your campus. We would like to hear from you."
        images={[galleryPhoto(galleryItems, 'gal-03', 1800)]}
      />
      <section className="sheet w">
        <div className="in talk">
          <Reveal as="form" onSubmit={openEmail}>
            <h2>Send us a message</h2>
            <label>
              Name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Subject
              <input name="subject" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} required></textarea>
            </label>
            <button type="submit" className="btn">
              Send Message
              <i>
                <ArrowRight className="i" aria-hidden="true" />
              </i>
            </button>
            <p className="hint">This opens your email app with the message ready to send.</p>
          </Reveal>

          <Reveal as="aside">
            <h3>Contact Info</h3>
            <p>If it is urgent, please call or email us directly.</p>
            <dl>
              <div>
                <MapPin className="i" aria-hidden="true" />
                <dt>Post Address</dt>
                <dd>{CONTACT.place}</dd>
              </div>
              <div>
                <Phone className="i" aria-hidden="true" />
                <dt>General Enquiries</dt>
                <dd>
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
                </dd>
              </div>
              <div>
                <Mail className="i" aria-hidden="true" />
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </dd>
              </div>
            </dl>
            <div className="acts">
              <Button to={CONTACT.whatsapp}>Join our WhatsApp channel</Button>
              {settings?.membershipUrl && (
                <Button outline to={settings.membershipUrl}>
                  Become a member
                </Button>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
