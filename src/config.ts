type VenueOption = {
  logo: string;
  name: string;
  caption: string;
};

export const config = {
  partnerName: 'Kiara Mae',
  myName: 'Haven Charles',
  myEmail: 'you@gmail.com',
  title: 'Can I Date You?',
  door: {
    kicker: 'psst… this is for you',
    line: 'Hey Kiara Mae… I made you something. 30 seconds, promise.',
    cta: 'Okay, show me →',
  },
  question: {
    headline: 'Can I date you?',
    yesLabel: 'Yes 🥰',
    noLabel: 'No',
    surrenderLabel: 'Okay fine… yes 💗',
  },
  dateTime: {
    headline: 'When are you free?',
    dateLabel: 'When are you free?',
    timeLabel: 'What time works?',
    continueLabel: 'Sounds good →',
    nudge: 'Pick a date and a time so I can plan properly 🥺',
  },
  venue: {
    headline: 'Where do you want to go?',
    confirmLabel: 'Confirm our date',
    previewLead: 'So:',
  },
  receipt: {
    header: '*** THANK YOU ***',
    brand: 'CAN I DATE YOU?',
    subtotal: '1 good night',
    serviceCharge: '0.00 (on me)',
    tax: '100% sincerity',
    total: 'ONE DATE 💗',
    paidLine: 'PAID IN FULL ✓',
    cashierPrefix: 'CASHIER:',
    issuedPrefix: 'DATE ISSUED:',
    footerQuote: "See you then. Don't be late. 💌",
    stamp: 'PAID',
    sendLabel: 'Send this to him 💌',
    sendingLabel: 'sealing the envelope…',
    successLabel: "Got it 💗 I'll see you there.",
    calendarLabel: 'Save to calendar',
    trustNote: 'Everything here goes straight to my inbox. Nothing is stored anywhere else.',
  },
venues: [
    { logo: '/church.jfif', name: 'Church Date', caption: 'Sunday service, then lunch. Perfect combo.' },
    { logo: '/jabii.jpg', name: 'Jollibee', caption: 'Chickenjoy supremacy. Non-negotiable.' },
    { logo: '/samgyup.jfif', name: 'Samgyupsal', caption: "Grill, wrap, repeat. I'll cook for you." },
    { logo: '/coffee.jfif', name: 'Coffee Date', caption: 'Long talk, cozy corner, zero rush.' },
    { logo: '/manginasal.png', name: 'Mang Inasal', caption: "Unli rice. I'm serious." },
    { logo: '/street.jfif', name: 'Street Food', caption: 'Fishballs, kwek-kwek, and adventure.' },
  ] as VenueOption[],
}
