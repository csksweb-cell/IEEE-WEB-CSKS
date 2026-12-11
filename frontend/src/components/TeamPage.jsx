import React from 'react'

const TEAM_GROUPS = [
  { key: 'execom', title: 'Professional Execom' },
  { key: 'student', title: 'Student Leadership Team' },
  { key: 'gsac', title: 'Graduate Student Activities Committee' },
]

const stripHonorific = (name = '') => name.replace(/^(dr|prof|mr|ms|mrs)\.?\s+/i, '').trim()

const getInitials = (name = '') => {
  const words = stripHonorific(name).split(/\s+/)
  return ((words[0]?.[0] || '') + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase()
}

export default function TeamPage({ members }) {
  const grouped = {
    execom: [],
    student: [],
    gsac: [],
  }

  ;(members || []).forEach((m) => {
    if (m.category === 'gsac') {
      grouped.gsac.push(m)
    } else if (m.category === 'student') {
      grouped.student.push(m)
    } else {
      grouped.execom.push(m)
    }
  })

  return (
    <section className="section team-page">
      <div className="wrap">
        <div className="team-page-head">
          <h2 className="h-sec">
            Our <em>Team</em>
          </h2>
        </div>

        <div className="team-page-groups">
          {TEAM_GROUPS.map(({ key, title }) => {
            const list = grouped[key] || []

            return (
              <div key={key} className="team-page-container">
                <div className="team-page-group-head">
                  <h3>{title}</h3>
                  <span className="team-count">{list.length}</span>
                </div>

                {list.length > 0 ? (
                  <div className="team-grid">
                    {list.map((person) => (
                      <article key={person._id || person.name} className="person-card">
                        <div className="person-avatar">
                          <span>{getInitials(person.name)}</span>
                          {person.photo && (
                            <img
                              src={person.photo}
                              alt={person.name}
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none'
                              }}
                            />
                          )}
                        </div>
                        <div className="person-info">
                          <span className="p-name">{person.name}</span>
                          {person.role && <span className="p-role">{person.role}</span>}
                          {person.organization && (
                            <span className="p-org">{person.organization}</span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="team-page-empty">No members listed yet.</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
