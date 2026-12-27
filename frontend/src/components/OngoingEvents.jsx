import React from 'react'
import { sized } from '../lib/media'
import { Button, Reveal } from './ui'

// Cards used on the home page and on the Ongoing Events page
export default function OngoingEvents({ ongoingEvents, settings, style }) {
  return (
    <div className="ong" style={style}>
      {(ongoingEvents ?? []).map((item) => (
        <Reveal as="article" key={item._id || item.title}>
          {item.poster && (
            <div className="p">
              <img src={sized(item.poster, 1400)} alt={`${item.title} poster`} />
            </div>
          )}
          <div>
            <h3>{item.title}</h3>
            {item.subtitle && <p>{item.subtitle}</p>}
            <Button to={item.registrationLink || settings?.membershipUrl || '/connect'}>
              {item.buttonText || 'Register'}
            </Button>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
