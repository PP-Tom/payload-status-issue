import type { Field } from 'payload'

import { slugField } from 'payload'

type Props = { prefix?: string }

export const slug: (props?: Props) => Field[] = (props) => [
  slugField(),
  {
    name: 'fullSlug',
    type: 'text',
    admin: {
      position: 'sidebar',
      hidden: true,
    },
    hooks: {
      beforeChange: [
        ({ value, siblingData }) => {
          if (!siblingData?.slug) return value

          const fullSlug = [props?.prefix, siblingData.slug].filter(Boolean).join('/')
          return `/${fullSlug}`
        },
      ],
    },
  },
]
