<div align="center">

<!-- Replace this URL with a real banner or screenshot of your app -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:ff6b6b,100:feca57&height=200§ion=header&text=Can%20I%20Date%20You%3F%20%F0%9F%92%8C&fontSize=42&fontColor=ffffff&fontAlignY=38&desc=A%20handmade%2C%20playful%20date%20invite%20with%20a%20Filipino%20street-food%20soul&descAlignY=58&descSize=16" width="100%" alt="Can I Date You Banner" />

<br />

<!-- Tech Stack Badges -->
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![EmailJS](https://img.shields.io/badge/EmailJS-FF6B6B?style=for-the-badge&logo=gmail&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<br />

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Site-ff6b6b?style=flat-square&logo=vercel)](http://kiara.novatexstudios.xyz/)
[![No Backend](https://img.shields.io/badge/Backend-None_Needed-2ecc71?style=flat-square)](#-emailjs--gmail-setup)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](#)

<p align="center">
  <b>Four quick steps. One runaway "No" button. One thermal-paper receipt of your date.</b><br />
  All answers are delivered straight to your Gmail via EmailJS — zero backend, zero database.
</p>

</div>

---

## ✨ Features

<table>
  <tr>
    <td width="50%">
      <h3>🏃‍♂️ Runaway "No" Button</h3>
      Dodges cursors and fingers playfully, while remaining fully keyboard-operable and accessible.
    </td>
    <td width="50%">
      <h3>🧾 Thermal-Paper Receipt</h3>
      Generates a printable-style receipt with random barcodes, custom quotes, and a date summary.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>💾 Smart Autosave</h3>
      Progress automatically saves to <code>localStorage</code> so an accidental refresh never wipes her answers.
    </td>
    <td width="50%">
      <h3>📅 Calendar Export & Audio</h3>
      Includes <code>.ics</code> calendar file generation and optional WebAudio chimes (muted by default).
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🥚 Secret Easter Egg</h3>
      Type <code>"yes"</code> anywhere on the keyboard to trigger a shower of hearts.
    </td>
    <td width="50%">
      <h3>♿ Motion Friendly</h3>
      Respects <code>prefers-reduced-motion</code> by disabling confetti, print animations, and drifting hearts.
    </td>
  </tr>
</table>

---

## ✅ Customization Checklist

Before deploying, personalize these files:

- [ ] **`src/config.ts`** — Update `partnerName`, `myName`, and `myEmail`
- [ ] **`config.venues`** — Swap in your 5 favorite street-food spots + captions
- [ ] **`config.receipt`** — Edit the subtotal, tax, quote, and stamp text
- [ ] **`config.door` / `config.question`** — Tweak the typewriter intro line & headlines
- [ ] **`.env.local`** — Add your 3 EmailJS keys *(see setup below)*
- [ ] **`index.html`** — Replace `og:image` with a real image URL for rich WhatsApp/iMessage previews

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Build for production (outputs static dist/ folder)
npm run build
