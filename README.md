# Can I Date You? 💌

A handmade, playful, single-page date invitation with a Filipino street-food soul.
Four quick steps, one runaway "No" button, and a thermal-paper receipt of your date —
with her answers delivered straight to your Gmail via EmailJS. No backend, no database.

---

## ✅ What to customize first

- [ ] `src/config.ts` → her name (`partnerName`), your name (`myName`), your Gmail (`myEmail`)
- [ ] The five venues + captions in `config.venues`
- [ ] Receipt copy (subtotal, tax, quote, stamp text) in `config.receipt`
- [ ] The typewriter door line + headlines in `config.door` / `config.question`
- [ ] `.env.local` → your 3 EmailJS IDs (see setup below)
- [ ] `index.html` → swap `og:image` for a real image URL so the WhatsApp/iMessage preview looks good

---

## Quick start

```bash
npm install
npm run dev
```

Production build (static, Vercel-ready):

```bash
npm run build
```

Outputs `dist/` — a fully static site. No server code.

---

## EmailJS + Gmail setup (step by step)

The email **is** your dashboard. When she taps *"Send this to him 💌"*, the browser
calls EmailJS directly and the answers land in your Gmail.

1. **Create a free account** at [https://www.emailjs.com](https://www.emailjs.com).
2. **Add a Gmail service** — *Email Services → Add New Service → Gmail*, then OAuth-connect
   the Google account you want to receive the answers in. EmailJS will give you a
   **Service ID** (e.g. `service_abc123`).
3. **Create an email template** — *Email Templates → Add New Template*.
   Set the subject to:

   ```
   💌 She said yes — here are the details
   ```

   Put **your Gmail address** in the **To Email** field.
4. **Map the six variables** into the template body. Use exactly these keys:

   ```
   Partner: {{partner_name}}
   Answer:  {{answer}}
   Date:    {{date}}
   Time:    {{time}}
   Venue:   {{venue}}
   Sent at: {{sent_at}}
   ```

   Save the template and copy its **Template ID** (e.g. `template_xyz789`).
5. **Copy the credentials into your project.** Duplicate the example file and fill it in:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   VITE_EMAILJS_SERVICE_ID=service_abc123
   VITE_EMAILJS_TEMPLATE_ID=template_xyz789
   VITE_EMAILJS_PUBLIC_KEY=YOUR_PUBLIC_KEY
   ```

   Your **Public Key** is in *Account → General*.
6. **Restart `npm run dev`** and test the full flow.

> **Limits & security:** the free tier is **200 emails/month** (plenty for one date).
> In the EmailJS dashboard, enable the **Allowed Domains** (origin list) so only your
> deployed Vercel URL can send — this blocks anyone else from burning your quota
> with your public key. If the env vars are missing, the app warns in the console
> and shows a friendly fallback with a pre-filled `mailto:` link — her answers are
> never lost.

---

## Editing `src/config.ts`

Everything personalizable lives in one file — no component edits needed:

| Key | What it controls |
|---|---|
| `partnerName` / `myName` / `myEmail` | Who she is, who you are, where answers go (fallback) |
| `door` | Typewriter intro line + button text |
| `question` | Headline, Yes/No labels, the surrender label |
| `dateTime` | Labels, continue button, the soft nudge text |
| `venue` | Headline, confirm label, preview-ticket lead-in |
| `receipt` | Every line printed on the receipt |
| `venues` | The five food spots: emoji, name, one-line caption |

---

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab repo.
2. In [Vercel](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
4. Add the three environment variables in **Project → Settings → Environment Variables**
   (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`).
5. Deploy. Then add your `https://your-app.vercel.app` domain to the EmailJS
   **Allowed Domains** allowlist.

---

## Project structure

```
src/
  components/   StepDoor, StepQuestion, StepDateTime, StepVenue, Receipt,
                Button, HeartField, RunawayNo, Barcode
  lib/          sendInvitation.ts (EmailJS), ics.ts (calendar file),
                barcode.ts (random bars), chime.ts (WebAudio)
  hooks/        useRunawayButton.ts, useLocalDraft.ts (localStorage autosave)
  types/        invitation.ts
  config.ts     ← all names, venues, and copy live here
```

## Notes

- Answers autosave to `localStorage` — a refresh won't wipe her progress.
- Type **"yes"** anywhere on the keyboard for a heart shower 🥚.
- The chime is muted by default; the bell toggle (bottom right) turns sound on.
- `prefers-reduced-motion` disables confetti, the print animation, and drifting hearts.
- The runaway "No" dodges the mouse/finger but stays fully keyboard-operable.
