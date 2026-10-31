import emailjs from '@emailjs/browser'
import type { InvitationPayload, SendResult } from '../types/invitation'

interface TemplateParams {
  partner_name: string
  answer: string
  date: string
  time: string
  venue: string
  sent_at: string
  [key: string]: string
}

export async function sendInvitation(payload: InvitationPayload): Promise<SendResult> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined

  if (!serviceId || !templateId || !publicKey) {
    console.warn('[can-i-date-you] Missing EmailJS env vars. Copy .env.example to .env.local and fill in your IDs.')
    return { ok: false, error: 'The mailbox is not wired up yet — use the email-app button below.' }
  }

  const params: TemplateParams = {
    partner_name: payload.partner_name,
    answer: payload.answer,
    date: payload.date,
    time: payload.time,
    venue: payload.venue,
    sent_at: payload.sent_at,
  }

  try {
    await emailjs.send(serviceId, templateId, params, { publicKey })
    return { ok: true }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unknown error while sending.' }
  }
}