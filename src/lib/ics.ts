import type { InvitationDraft } from '../types/invitation'
import { config } from '../config'

function esc(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

function stamp(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`
}

export function buildICS(draft: InvitationDraft): string {
  const [y, mo, da] = draft.date.split('-').map(Number)
  const [h, mi] = draft.time.split(':').map(Number)
  const start = new Date(y, mo - 1, da, h, mi)
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)

  const venue = config.venues.find(v => v.name === draft.venue)
  const venueName = draft.venue ?? 'TBD'
  const description = venue?.caption
    ? `${venue.caption} — ${venueName}. Don't be late.`
    : `Our date at ${venueName}. Don't be late.`

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Can I Date You//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@can-i-date-you`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(`Date with ${config.partnerName}`)}`,
    `LOCATION:${esc(venueName)}`,
    `DESCRIPTION:${esc(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n') + '\r\n'
}

export function downloadICS(draft: InvitationDraft): void {
  const blob = new Blob([buildICS(draft)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'our-date.ics'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}