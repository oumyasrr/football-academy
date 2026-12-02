'use client'

import { Analytics } from '@vercel/analytics/next'

export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url)
        // Confirmation URLs contain signed booking references and must not be tracked.
        if (/\/booked\/?$/.test(url.pathname)) return null
        // Page popularity does not require query parameters or fragments.
        url.search = ''
        url.hash = ''
        return { ...event, url: url.toString() }
      }}
    />
  )
}
