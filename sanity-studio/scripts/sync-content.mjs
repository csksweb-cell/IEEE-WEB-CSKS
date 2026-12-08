import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'kvtr8mms',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_AUTH_TOKEN,
  useCdn: false,
})

const HERO_SUBTITLE =
  'The IEEE Computer Society community in Kerala is built by the members, volunteers, chapters and student branches who contribute to it. Together, they organise workshops, hackathons, technical talks and other programmes that help students and professionals strengthen their skills, exchange ideas and connect with peers across the state.'

const hero = await client.fetch('*[_type == "hero"][0]{_id}')
if (hero?._id) {
  await client.patch(hero._id).set({ subtitle: HERO_SUBTITLE }).commit()
  console.log('Updated hero:', hero._id)
}

const pillars = await client.fetch('*[_type == "pillar"]{_id, title, description}')
let updated = 0

for (const p of pillars) {
  const newTitle = p.title?.replace(/distinguished lectures/gi, 'Networking')
  const newDesc = p.description
    ?.replace(/distinguished lectures/gi, 'Networking')
    .replace(/\s*[—–-]\s*/g, ' ')

  if (newTitle !== p.title || newDesc !== p.description) {
    await client.patch(p._id).set({ title: newTitle, description: newDesc }).commit()
    console.log('Updated pillar:', p._id)
    updated++
  }
}

console.log(`Checked ${pillars.length} pillars, updated ${updated}.`)
