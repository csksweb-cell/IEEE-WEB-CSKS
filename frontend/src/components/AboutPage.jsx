import React, { useEffect, useRef, useState } from 'react'
import { ABOUT_TEXT, AWARDS, LEGACY, TEAMS } from '../lib/site'
import { galleryPhoto, sized } from '../lib/media'
import { calm, useScrollFrame } from '../lib/scroll'
import { Button, Portrait, Reveal, Stage } from './ui'

function Carousel({ storyChapters }) {
  const slides = (storyChapters ?? [])
    .filter((ch) => ch.image)
    .map((ch) => ({
      key: ch._id || ch.image,
      src: sized(ch.image, 1800),
      alt: ch.imageAlt || ch.titlePrefix || 'IEEE CS Kerala Chapter milestone',
    }))
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(!calm)

  useEffect(() => {
    if (!auto || slides.length <= 1) return undefined
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), 3500)
    return () => clearInterval(timer)
  }, [auto, slides.length])

  if (!slides.length) return null

  return (
    <Reveal className="car">
      {slides.map((slide, i) => (
        <img key={slide.key} src={slide.src} alt={slide.alt} className={i === active ? 'on' : undefined} />
      ))}
      {slides.length > 1 && (
        <div className="dots">
          {slides.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              aria-pressed={i === active}
              aria-label={`Photo ${i + 1} of ${slides.length}`}
              onClick={() => {
                setAuto(false)
                setActive(i)
              }}
            ></button>
          ))}
        </div>
      )}
    </Reveal>
  )
}

// Words light up as they scroll into reading position
function ReadingText({ text }) {
  const ref = useRef(null)

  useScrollFrame(() => {
    const line = window.innerHeight * 0.74
    ;[...ref.current.children].forEach((word) =>
      word.classList.toggle('lit', word.getBoundingClientRect().top < line)
    )
  })

  return (
    <p className="words" ref={ref}>
      {text.split(' ').map((word, i) => (
        <React.Fragment key={i}>
          <span>{word}</span>{' '}
        </React.Fragment>
      ))}
    </p>
  )
}

export default function AboutPage({ storyChapters, settings, galleryItems, teamMembers }) {
  const findPhoto = (name) =>
    (teamMembers ?? []).find((m) => m.photo && (m.name || '').toLowerCase().endsWith(name.toLowerCase()))?.photo

  return (
    <>
      <Stage
        long
        title={
          <>
            IEEE Computer Society
            <br />
            Kerala Chapter
          </>
        }
        images={[galleryPhoto(galleryItems, 'gal-06', 1800)]}
      />

      <section className="sheet k dk">
        <div className="in">
          <Carousel storyChapters={storyChapters} />
          <ReadingText text={ABOUT_TEXT} />
          <Button to={settings?.membershipUrl || '/connect'}>Join Us</Button>
        </div>
      </section>

      <section className="sheet y">
        <div className="in">
          <Reveal className="stagehead">
            <h2>
              An <span style={{ whiteSpace: 'nowrap' }}>award-winning</span> chapter.
            </h2>
            <p>
              IEEE Computer Society has more than 60,000 members worldwide. Here in Kerala, 104 professionals and 1681 students are part of it.
            </p>
          </Reveal>
          <div className="rows big">
            {AWARDS.map((award) => (
              <Reveal key={award.year}>
                <b>{award.year}</b>
                <div>
                  <h3>{award.title}</h3>
                  <p>{award.by}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet w">
        <div className="in">
          <Reveal className="hd">
            <h2>The teams behind it.</h2>
            <Button to="/team">Our Team</Button>
          </Reveal>
          <div className="rows">
            {TEAMS.map((team) => (
              <Reveal key={team.title}>
                <h3>{team.title}</h3>
                <p>{team.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet k">
        <div className="in">
          <Reveal as="h2" className="lg">
            Our Legacy
          </Reveal>
          {LEGACY.map((group) => (
            <section className="grp" key={group.title}>
              <Reveal className="hd">
                <h2>{group.title}</h2>
              </Reveal>
              <div className="team">
                {group.people.map(([name, years], i) => (
                  <Reveal as="article" key={name} delay={i}>
                    <Portrait name={name} photo={findPhoto(name)} />
                    <h3>{name}</h3>
                    <p>{years}</p>
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
