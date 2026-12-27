import React from 'react'
import { SESSION_URL, SUPPORT } from '../lib/site'
import { galleryPhoto } from '../lib/media'
import { Button, Reveal } from './ui'

export default function Support({ galleryItems }) {
  const panel = galleryPhoto(galleryItems, 'gal-03')

  return (
    <>
      <section className="sheet k">
        <div className="in">
          <Reveal className="hd">
            <h2>Support at every step.</h2>
          </Reveal>
          <div className="sup">
            {SUPPORT.map((item, i) => {
              const photo = galleryPhoto(galleryItems, item.photo, 800)
              return (
                <Reveal as="article" key={item.title} delay={i}>
                  {photo && <img src={photo} alt="" />}
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="sheet w">
        <div className="in host">
          <Reveal>
            <h2>Bring a Membership Development Session to your campus.</h2>
            <p>
              We run these sessions online and in person. They show students what IEEE Computer Society membership opens up: new skills, a wider network and room to grow.
            </p>
            <Button to={SESSION_URL}>Register</Button>
          </Reveal>
          {panel && (
            <Reveal className="hostpic">
              <img src={panel} alt="Speakers on a chapter panel" />
            </Reveal>
          )}
        </div>
      </section>
    </>
  )
}
