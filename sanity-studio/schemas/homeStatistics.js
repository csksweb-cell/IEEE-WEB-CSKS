export default {
  name: 'homeStatistics',
  title: 'Home Page Statistics',
  type: 'document',
  fields: [
    {
      name: 'studentBranches',
      title: 'No. of Student Branches',
      description: 'Number or display value (e.g. "60+" or "60")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'members',
      title: 'No. of Members',
      description: 'Number or display value (e.g. "12K+" or "1500")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'programsConducted',
      title: 'Programs Conducted',
      description: 'Number or display value (e.g. "500+" or "120")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'teamMembers',
      title: 'Team Members',
      description: 'Number or display value (e.g. "45" or "40+")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Home Page Statistics',
      }
    },
  },
}
