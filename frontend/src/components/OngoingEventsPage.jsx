import React from 'react'

export default function OngoingEventsPage({ ongoingEvents, settings }) {
  const list = ongoingEvents ?? []

  return (
    <section className="section ongoing-page">
      <div className="wrap">
        <div className="ongoing-page-head">
          <h2 className="h-sec">
            Ongoing <em>Events</em>
          </h2>
        </div>

        <div className="ongoing-page-list">
          {list.map((item) => {
            const href = item.registrationLink || settings?.membershipUrl || '#community'
            const isExternal = /^https?:\/\//i.test(href)

            return (
              <article key={item._id || item.title} className="ongoing-page-card">
                <h3 className="ongoing-page-title">{item.title}</h3>
                {item.subtitle && <p className="ongoing-page-date">{item.subtitle}</p>}
                {item.poster && (
                  <img
                    src={item.poster}
                    alt={`${item.title} poster`}
                    className="ongoing-page-poster"
                    loading="lazy"
                  />
                )}
                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="btn btn-primary ongoing-btn"
                >
                  {item.buttonText || 'Register'}
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
