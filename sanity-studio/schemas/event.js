export default {
  name: 'event',
  title: 'Events',
  type: 'document',
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'logo',
      title: 'Event Logo',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'category',
      title: 'Category (Workshop, Hackathon, Lecture, Community)',
      type: 'string',
    },
    {
      name: 'date',
      title: 'Date String (e.g. "Aug 09 · Kochi", "Aug 23–24 · Trivandrum")',
      type: 'string',
    },
    {
      name: 'metaTags',
      title: 'Metadata Tags (e.g. ["Full-day · Hands-on", "Seats limited"])',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'posters',
      title: 'Event Posters',
      description: 'Add any number of posters or images for this event.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              title: 'Caption (optional)',
              type: 'string',
            },
          ],
        },
      ],
      options: {
        layout: 'grid',
      },
    },
    {
      name: 'link',
      title: 'Registration / Details Link',
      type: 'url',
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
    },
  ],
}
