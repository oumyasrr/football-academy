import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { PageTitle } from '@/components/site/PageTitle'
import { FramedCard } from '@/components/site/FramedCard'
import { ButtonLink } from '@/components/site/ButtonLink'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Our Coaches', description: 'Meet our football coaches and discover their training sessions.' }

export default async function CoachesPage() {
  const payload = await getPayload({ config })
  const { docs: coaches } = await payload.find({ collection: 'coaches', sort: 'name', depth: 0, pagination: false, joins: false })
  return (
    <div className="pb-6">
      <PageTitle title="Our Coaches" intro="Meet our coaching team, explore their specialisations and find the right training for your goals." />
      {coaches.length === 0 ? <p>Coach profiles are coming soon.</p> : (
        <ul className="grid gap-block sm:grid-cols-2">
          {coaches.map(coach => (
            <li key={coach.id}>
              <FramedCard title={coach.name} href={`/coaches/${coach.slug}`} accent="coral" headingLevel="h2">
                <p className="font-semibold">{coach.specialisation}</p>
                <p>{coach.biography}</p>
                <ButtonLink href={`/coaches/${coach.slug}`} aria-label={`View coach profile: ${coach.name}`}>View coach profile</ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
