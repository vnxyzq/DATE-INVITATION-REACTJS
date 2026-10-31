export interface InvitationDraft {
  answer: 'yes' | null
  date: string
  time: string
  venue: string | null
}

export const emptyDraft: InvitationDraft = {
  answer: null,
  date: '',
  time: '',
  venue: null,
}

export interface InvitationPayload {
  partner_name: string
  answer: string
  date: string
  time: string
  venue: string
  sent_at: string
}

export interface SendResult {
  ok: boolean
  error?: string
}

export type Step = 0 | 1 | 2 | 3 | 4
