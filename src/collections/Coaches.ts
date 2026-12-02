import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Training records store the relationship once; coaches read it back through the join.
export const Coaches: CollectionConfig = {
  slug: 'coaches',
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'specialisation', type: 'text', required: true },
    { name: 'biography', type: 'textarea', required: true },
    { name: 'trainingSessions', type: 'join', collection: 'clinics', on: 'coaches' },
  ],
}
