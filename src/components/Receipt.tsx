import { useActionState, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Barcode } from './Barcode'
import { sendInvitation } from '../lib/sendInvitation'
import { downloadICS } from '../lib/ics'
import { config } from '../config'
import type { InvitationDraft } from '../types/invitation'

interface ReceiptProps {
  draft: InvitationDraft
}

type SendState = { status: 'idle' | 'success' | 'error'; error?: string }

function Sep() {
  return (
    <div className="receipt-sep" aria-hidden="true">
      {'*'.repeat(32)}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="receipt-row">
      <span className="r-label">{label}</span>
      <span className="r-dots" aria-hidden="true" />
      <span className="r-value">{value}</span>
    </div>
  )
}

function formatReceiptDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`)
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatReceiptTime(value: string): string {
  const [h, m] = value.split(':').map(Number)
  const d = new Date()
  d.setHours(h, m, 0, 0)
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

export function Receipt({ draft }: ReceiptProps) {
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const celebrated = useRef(false)

  const celebrate = () => {
    if (celebrated.current || reduced) return
    celebrated.current = true
    confetti({
      particleCount: 130,
      spread: 85,
      origin: { y: 0.35 },
      colors: ['#d84343', '#f2a7a7', '#f7d794', '#e8b4b8', '#fdf8f3'],
    })
  }

  const [sendState, sendDispatch, isSending] = useActionState<SendState, FormData>(
    async (_prev: SendState, _formData: FormData): Promise<SendState> => {
      const result = await sendInvitation({
        partner_name: config.partnerName,
        answer: 'YES 🥰',
        date: formatReceiptDate(draft.date),
        time: formatReceiptTime(draft.time),
        venue: draft.venue ?? '',
        sent_at: new Date().toLocaleString(),
      })
      if (result.ok) return { status: 'success' }
      return { status: 'error', error: result.error ?? 'Something went wrong. Please try again.' }
    },
    { status: 'idle' },
  )

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('She said yes — here are the details (fallback)')
    const body = encodeURIComponent(
      [
        `Partner: ${config.partnerName}`,
        'Answer: YES 🥰',
        `Date: ${formatReceiptDate(draft.date)}`,
        `Time: ${formatReceiptTime(draft.time)}`,
        `Venue: ${draft.venue ?? ''}`,
        `Sent at: ${new Date().toLocaleString()}`,
      ].join('\n'),
    )
    return `mailto:${config.myEmail}?subject=${subject}&body=${body}`
  }, [draft.date, draft.time, draft.venue])

  return (
    <section className="step receipt-step" aria-label="Your date receipt">
      <motion.div
        className="receipt"
        initial={reduced ? false : { clipPath: 'inset(0% 0% 100% 0%)', y: 24 }}
        animate={reduced ? undefined : { clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={celebrate}
      >
        <div className="receipt-inner">
          <p className="r-center r-thanks">{config.receipt.header}</p>
          <p className="r-center r-brand">{config.receipt.brand}</p>
          <p className="r-center r-sub">
            {config.title} — EST. {new Date().getFullYear()}
          </p>
          <Sep />
          <Row label="DATE" value={formatReceiptDate(draft.date)} />
          <Row label="TIME" value={formatReceiptTime(draft.time)} />
          <Row label="VENUE" value={draft.venue ?? ''} />
          <Row label="GUEST" value={config.partnerName} />
          <Row label="QTY" value="1 (you)" />
          <Sep />
          <Row label="SUBTOTAL" value={config.receipt.subtotal} />
          <Row label="SERVICE CHARGE" value={config.receipt.serviceCharge} />
          <Row label="TAX" value={config.receipt.tax} />
          <div className="receipt-sep receipt-sep-dash" aria-hidden="true">
            {'-'.repeat(32)}
          </div>
          <Row label="TOTAL" value={config.receipt.total} />
          <Sep />
          <p className="r-center">{config.receipt.paidLine}</p>
          <Row label={config.receipt.cashierPrefix} value={config.myName} />
          <Row label={config.receipt.issuedPrefix} value={new Date().toLocaleString()} />
          <Sep />
          <p className="r-center r-quote">{config.receipt.footerQuote}</p>
          <Barcode />
        </div>
        <div className="stamp" aria-hidden="true">
          {config.receipt.stamp}
        </div>
      </motion.div>

      <div className="send-panel">
        <p className="trust">{config.receipt.trustNote}</p>
        {sendState.status !== 'success' && (
          <form action={sendDispatch} className="send-form">
            <button type="submit" className="btn btn-primary" disabled={isSending}>
              {isSending ? (
                <motion.span
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                >
                  {config.receipt.sendingLabel}
                </motion.span>
              ) : (
                config.receipt.sendLabel
              )}
            </button>
          </form>
        )}
        {sendState.status === 'success' && (
          <motion.div
            className="success-banner"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <p>{config.receipt.successLabel}</p>
            <button type="button" className="btn btn-secondary" onClick={() => downloadICS(draft)}>
              {config.receipt.calendarLabel}
            </button>
          </motion.div>
        )}
        {sendState.status === 'error' && (
          <div className="error-banner" role="alert">
            <p>{sendState.error}</p>
            <a className="btn btn-ghost" href={mailtoHref}>
              Send via your email app instead
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
