import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'default',
  title: 'IEEE CS Kerala Chapter Studio',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'kvtr8mms',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
            S.listItem()
              .title('Home Page Content')
              .id('hero')
              .child(
                S.document()
                  .schemaType('hero')
                  .documentId('hero')
              ),
            S.listItem()
              .title('Home Page Statistics')
              .id('homeStatistics')
              .child(
                S.document()
                  .schemaType('homeStatistics')
                  .documentId('homeStatistics')
              ),
            S.divider(),
            S.documentTypeListItem('ongoingEvent').title('Home Page Ongoing Events'),
            S.documentTypeListItem('storyChapter').title('About Us Carousel Images'),
            S.documentTypeListItem('pillar').title('Home Page What We Do'),
            S.documentTypeListItem('event').title('Events'),
            S.documentTypeListItem('teamMember').title('Leadership & Office Bearers'),
            S.documentTypeListItem('galleryItem').title('Gallery Photos'),
          ])
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
