import React from 'react'
import { TEAM_GROUPS, groupMembers } from '../lib/people'
import { Portrait, Reveal } from './ui'
import TeamPoster from './TeamPoster'

export default function TeamPage({ members }) {
  const grouped = groupMembers(members)

  return (
    <>
      <TeamPoster members={members} />
      <section className="sheet k">
        <div className="in">
          {TEAM_GROUPS.map(({ key, title }) => {
            const list = grouped[key]
            return (
              <section className="grp" key={key}>
                <Reveal className="hd">
                  <h2>{title}</h2>
                  <span>
                    {list.length} {list.length === 1 ? 'member' : 'members'}
                  </span>
                </Reveal>
                {list.length > 0 ? (
                  <div className="team">
                    {list.map((person, i) => (
                      <Reveal as="article" key={person._id || person.name} delay={i % 5}>
                        <Portrait name={person.name} photo={person.photo} />
                        <h3>{person.name}</h3>
                        {person.role && <p>{person.role}</p>}
                        {person.organization && <p className="org">{person.organization}</p>}
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <p className="empty">No members listed yet.</p>
                )}
              </section>
            )
          })}
        </div>
      </section>
    </>
  )
}
