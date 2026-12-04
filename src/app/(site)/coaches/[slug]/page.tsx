import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { FramedCard } from '@/components/site/FramedCard'
import { ButtonLink } from '@/components/site/ButtonLink'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }
const findCoach = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'coaches', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: { trainingSessions: { limit: 100 } } })).docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const coach = await findCoach((await params).slug)
  return coach ? {
  title: coach.name,
  description: `Meet ${coach.name}, specialising in ${coach.specialisation}. Discover their background and training sessions.`
} : {}
}

export default async function CoachPage({ params }: Props) {
  const coach = await findCoach((await params).slug)
  if (!coach) notFound()
  const sessions = (coach.trainingSessions?.docs ?? []).filter(session => typeof session === 'object' && session !== null)
  return (
    <article className="pb-6">
      <ParentLink href="/coaches" label="Our Coaches" current={coach.name} />
      <PageTitle title={coach.name} intro={coach.specialisation} className="mt-3 sm:mt-4" />
      <section className="grid gap-3 mb-8" aria-labelledby="about-coach">
        <h2 id="about-coach" className="text-2xl">About the coach</h2>
        <p className="max-w-(--container-reading)">{coach.biography}</p>
      </section>
      <section className="grid gap-4" aria-labelledby="coach-training">
        <h2 id="coach-training" className="text-2xl">Training sessions</h2>
        {sessions.length === 0 ? <p>No training sessions are assigned to this coach yet.</p> : (
          <ul className="grid gap-block sm:grid-cols-2">
            {sessions.map(session => (
              <li key={session.id}>
                <FramedCard title={session.name} href={`/clinics/${session.slug}`} accent="coral" headingLevel="h3">
                  <p>{session.summary}</p>
                  <ButtonLink href={`/clinics/${session.slug}`}>View training</ButtonLink>
                </FramedCard>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  )
}
