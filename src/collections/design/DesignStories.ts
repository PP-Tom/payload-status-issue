import type { CollectionConfig } from 'payload'

import { slug } from '@/fields/slug'

export const DesignStories: CollectionConfig = {
  slug: 'design-stories',
  trash: true,
  labels: {
    singular: 'Design Story',
    plural: 'Design Stories',
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt', '_status'],
    listSearchableFields: ['title', 'title.en'],
    useAsTitle: 'title',
    group: 'Design',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
    },
    ...slug({ prefix: 'design-stories' }),
  ],
  versions: {
    drafts: { autosave: { interval: 300 } },
    maxPerDoc: 50,
  },
}
