import { createClient } from '@sanity/client'

const projectId = (process.env.SANITY_STUDIO_PROJECT_ID || '').trim()
const dataset = (process.env.SANITY_STUDIO_DATASET || '').trim()
const token = (process.env.SANITY_API_TOKEN || '').trim()
const overwrite = process.argv.includes('--overwrite')

if (!projectId) {
  console.error('Missing SANITY_STUDIO_PROJECT_ID. Refusing to guess a project.')
  process.exit(1)
}

if (!dataset) {
  console.error('Missing SANITY_STUDIO_DATASET. Pass the dataset explicitly, for example SANITY_STUDIO_DATASET=production.')
  process.exit(1)
}

if (!token) {
  console.error('Missing SANITY_API_TOKEN. Create a write token in sanity.io/manage and pass it through the environment.')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.SANITY_STUDIO_API_VERSION || '2024-01-01',
  token,
  useCdn: false,
})

// Only the two singleton documents are seeded. Lists such as events, team
// members and gallery items are intentionally left empty so no placeholder
// people or events are published. Add real content in Sanity Studio.
const documents = [
  {
    _id: 'siteSettings',
    _type: 'siteSettings',
    title: 'IEEE Computer Society Kerala Chapter',
    chapterName: 'IEEE Computer Society Kerala Chapter',
    description: 'Placeholder site description. Replace this in Sanity Studio.',
    membershipUrl: 'https://cs.ieeekerala.org',
    socialLinks: {},
  },
  {
    _id: 'hero',
    _type: 'hero',
    badge: 'Placeholder badge. Replace this in Sanity Studio.',
    titleLine1: 'Placeholder headline',
    titleAccent: 'accent',
    titleLine2: 'placeholder line',
    subtitle: 'Placeholder subtitle. Replace this in Sanity Studio.',
    primaryCtaText: 'Explore',
    primaryCtaLink: '#story',
    secondaryCtaText: 'Learn more',
    secondaryCtaLink: '#events',
    marqueeKeywords: [
      'Workshops',
      'Hackathons',
      'Distinguished Lectures',
      'Student Branches',
      'Research',
      'Mentorship',
    ],
  },
]

const mutation = overwrite ? 'createOrReplace' : 'createIfNotExists'

console.log(`Seeding ${documents.length} document(s) into ${projectId}/${dataset} using ${mutation}.`)

try {
  for (const document of documents) {
    const result = await client[mutation](document)
    console.log(`- ${result._id}`)
  }

  console.log('Seed complete.')
} catch (error) {
  console.error('Seed failed:', error instanceof Error ? error.message : error)
  process.exit(1)
}
