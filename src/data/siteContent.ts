export interface StoryChapter {
  id: string;
  numeral: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  start: number;
  end: number;
  /** Keyframe index (1..120) representing the visual peak of this chapter */
  anchorFrame: number;
  align: 'left' | 'center' | 'right';
}

export interface CharterTabItem {
  id: 'priorities' | 'fit' | 'before';
  label: string;
  heading: string;
  lead: string;
  points: {
    index: string;
    title: string;
    body: string;
  }[];
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type PageRoute = '/' | '/private-jet-charter' | '/about';

export const ROUTES: { path: PageRoute; label: string }[] = [
  { path: '/', label: 'Home' },
  { path: '/private-jet-charter', label: 'Services' },
  { path: '/about', label: 'About us' },
];

export const SITE = {
  brand: 'Elite Jet',
  legalEntity: 'Elite Jet LLC',
  officialUrl: 'https://elitejetllc.com/',
  instagramUrl: 'https://www.instagram.com/flyelitejet.llc/',
  instagramHandle: '@flyelitejet.llc',
  jetInsightUrl: 'https://client.jetinsight.com/embed/elite-jet-llc/Web-Request?',
  email: 'info@elitejetllc.com',
  address: '8435 Grand Prix Lane, Boynton Beach, FL 33472, United States',
  shortAddress: '8435 Grand Prix Lane, Boynton Beach, FL 33472',
  whatsappBase:
    "https://wa.me/19144338071?text=Hello%20Elite%20Jet%2C%20I'd%20like%20to%20enquire%20about%20your%20private%20aviation%20services.",
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=8435+Grand+Prix+Lane,+Boynton+Beach,+FL+33472,+United+States',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=8435+Grand+Prix+Lane,+Boynton+Beach,+FL+33472,+United+States',
  heroVideo1080p: '/assets/hero/elite-jet-hero-1080p.mp4',
  heroPoster: '/assets/hero/poster.jpg',
  ogImage: '/assets/hero/og-image.jpg',
  totalFrames: 120,
  assets: {
    heroAircraft: '/assets/elite/hero-aircraft-desktop.webp',
    homeCabin: '/assets/elite/home-cabin.webp',
    aboutCabin: '/assets/elite/about-cabin.webp',
    privateCharterFlight: '/assets/elite/private-charter-flight.webp',
    privateCharterOpening: '/assets/elite/private-charter-opening.webp',
    brandLogo: '/assets/brand/elite-jet-primary-dark.svg',
    brandFavicon: '/assets/brand/elite-jet-favicon.svg',
    whatsappGlyph: '/assets/brand/whatsapp-glyph.svg',
  },
} as const;

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'boarding',
    numeral: '01',
    label: 'Boarding',
    eyebrow: 'Private jet charter',
    title: 'Fly Private. On your terms.',
    description:
      'Private jet charter for travelers who value time, flexibility, and control.',
    start: 0.0,
    end: 0.21,
    anchorFrame: 1,
    align: 'left',
  },
  {
    id: 'entry',
    numeral: '02',
    label: 'Galley',
    eyebrow: 'Your itinerary first',
    title: 'Built around your schedule',
    description:
      'Planning starts with where and when you need to travel, rather than a fixed commercial-airline timetable.',
    start: 0.21,
    end: 0.42,
    anchorFrame: 34,
    align: 'right',
  },
  {
    id: 'cabin',
    numeral: '03',
    label: 'Main cabin',
    eyebrow: 'Control over your time',
    title: 'Space to travel quietly',
    description:
      'Shape the timing and plans for your trip around what matters to you, inside a calm, private cabin.',
    start: 0.42,
    end: 0.65,
    anchorFrame: 62,
    align: 'left',
  },
  {
    id: 'lounge',
    numeral: '04',
    label: 'Lounge',
    eyebrow: 'Flexibility for the trip',
    title: 'A client-led approach',
    description:
      'Share the route, dates, and preferences you want considered so the request reflects the trip you have in mind.',
    start: 0.65,
    end: 0.83,
    anchorFrame: 84,
    align: 'right',
  },
  {
    id: 'suite',
    numeral: '05',
    label: 'Aft suite',
    eyebrow: 'Private charter request',
    title: 'Where do you want to go next?',
    description:
      'Share your trip details once in one place. Final pricing and aircraft availability are confirmed separately.',
    start: 0.83,
    end: 1.0,
    anchorFrame: 118,
    align: 'center',
  },
];

export const MANIFESTO_QUOTE =
  'We think of aviation as a kind of time machine. For some journeys, private charter can offer more control over schedules and routing, helping travelers make better use of their time.';

export const CHARTER_TABS: CharterTabItem[] = [
  {
    id: 'priorities',
    label: 'Your route, your priorities',
    heading: 'Private jet charter, planned around your itinerary.',
    lead: 'Share the route and timing that matter for your trip — enter your details once to request follow-up.',
    points: [
      {
        index: '01.',
        title: 'Built around your itinerary',
        body: 'Private charter planning starts with your itinerary, not a fixed airline timetable.',
      },
      {
        index: '02.',
        title: 'More control over your time',
        body: 'Shape the timing and plans for your trip around what matters to you.',
      },
      {
        index: '03.',
        title: 'One clear quote request',
        body: 'Enter your trip and contact details once in the request form.',
      },
    ],
    imageSrc: SITE.assets.homeCabin,
    imageAlt: 'Interior view of a private jet cabin configured for comfortable travel',
    imageCaption: 'Private cabin perspective from Elite Jet',
  },
  {
    id: 'fit',
    label: 'When private charter fits',
    heading: 'Travel on your terms.',
    lead: 'Private charter can offer more control over schedules and routing, helping travelers plan around what matters to them.',
    points: [
      {
        index: '01.',
        title: 'Your itinerary comes first',
        body: 'Planning starts with where and when you need to travel, rather than a fixed commercial-airline schedule.',
      },
      {
        index: '02.',
        title: 'More control over your time',
        body: 'Private charter gives you more control over the timing and planning of a trip.',
      },
      {
        index: '03.',
        title: 'Flexibility for the trip',
        body: 'Charter can suit travel plans where timing, routing, or itinerary flexibility matters.',
      },
    ],
    imageSrc: SITE.assets.privateCharterFlight,
    imageAlt: 'Private jet aircraft soaring above clouds during charter flight',
    imageCaption: 'Routing built around your departure and arrival windows',
  },
  {
    id: 'before',
    label: 'Before you request a quote',
    heading: 'Clear expectations from the start.',
    lead: 'Every charter request starts with your trip: where you need to travel, when, and who is traveling.',
    points: [
      {
        index: '01.',
        title: 'One-step inquiry',
        body: 'Enter trip and contact details once in the request form. Submitting asks for follow-up — you remain in control of when to send it.',
      },
      {
        index: '02.',
        title: 'Separate confirmation',
        body: 'A quote request is not final pricing and does not confirm aircraft availability or create a binding reservation.',
      },
      {
        index: '03.',
        title: 'Direct agreement',
        body: 'This website does not book a flight or take payment. Any actual charter arrangement is subject to separate confirmation and written terms.',
      },
    ],
    imageSrc: SITE.assets.privateCharterOpening,
    imageAlt: 'Private charter travel preparation and aircraft exterior overview',
    imageCaption: 'Direct, transparent quote coordination',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Open the quote form',
    body: 'Start a request with the button on this website.',
  },
  {
    number: '02',
    title: 'Share your trip details',
    body: 'Enter your route, dates, passenger count, and contact details once in the form.',
  },
  {
    number: '03',
    title: 'Submit your request',
    body: 'Submit the form when you are ready to request follow-up.',
  },
  {
    number: '04',
    title: 'Confirm final details',
    body: 'Final pricing and aircraft availability need to be confirmed separately.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01.',
    title: 'Trip-first planning',
    body: 'Begin with your itinerary, timing, and preferences.',
  },
  {
    index: '02.',
    title: 'Clear next steps',
    body: 'Submit the form to request follow-up. Final pricing and aircraft availability are confirmed separately.',
  },
  {
    index: '03.',
    title: 'Your preferences shape the request',
    body: 'Share the timing and preferences you want considered so the request reflects the trip you have in mind.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-where',
    question: 'Where do I enter my trip details?',
    answer:
      'Use the Request a quote button above or the private enquiry form below to enter your itinerary and contact details once.',
  },
  {
    id: 'faq-book',
    question: 'Does this book a flight?',
    answer:
      'No. Submitting a quote request does not book a flight or confirm aircraft availability. Final pricing and availability are confirmed separately.',
  },
  {
    id: 'faq-send',
    question: 'Will you send the request for me?',
    answer:
      'No. You submit the request yourself through the form, or choose to continue directly on JetInsight or WhatsApp when you are ready.',
  },
];

export const PRIVACY_NOTICE = {
  title: 'Privacy Notice',
  effectiveDate: 'November 28, 2026',
  sections: [
    {
      heading: 'Who this notice applies to',
      body: 'This notice applies to visitors who use the Elite Jet website at elitejetllc.com, including its quote-request handoff to JetInsight.',
    },
    {
      heading: 'Information processed when you use the website',
      body: 'Normal website requests may involve technical information such as your IP address, browser and device information, request timestamps, requested pages and URLs, and security or request metadata. Hosting and security infrastructure providers process requests to deliver and protect the site.',
    },
    {
      heading: 'Quote and contact information',
      body: "JetInsight hosts the official quote form and asks for trip and contact details. You choose whether to submit it. When you do, those details are sent directly to JetInsight for processing. The submission is a quote inquiry, not a booking or confirmed flight. Review JetInsight's privacy notice before submitting.",
    },
    {
      heading: 'Cookies and tracking',
      body: 'The public Elite Jet website does not use advertising or analytics tracking technologies for ordinary visitors.',
    },
    {
      heading: 'Your privacy rights & contact',
      body: 'Depending on where you live and applicable law, you may have rights concerning personal information. For questions about this notice or a privacy request, contact Elite Jet LLC at info@elitejetllc.com or 8435 Grand Prix Lane, Boynton Beach, FL 33472, United States.',
    },
  ],
};

export const TERMS_NOTICE = {
  title: 'Website Terms',
  effectiveDate: 'October 13, 2026',
  governingLaw: 'Florida',
  sections: [
    {
      heading: 'Website purpose',
      body: "The website provides information about private charter travel and links to JetInsight's hosted form for quote requests. It is an information website; it does not itself arrange or book a flight.",
    },
    {
      heading: 'Quote requests',
      body: 'Submitting a request asks for follow-up; it does not create a reservation, booking, transportation contract, guaranteed availability, or binding price, and it is not an acceptance or confirmation of service.',
    },
    {
      heading: 'No booking or availability confirmation',
      body: 'The website does not book flights, take payments, create reservations, confirm aircraft availability, or execute a charter agreement. A trip is not confirmed by using the website or submitting a quote request.',
    },
    {
      heading: 'Separate charter or service agreement',
      body: 'Any actual charter or transportation arrangement, if agreed, will be subject to separate confirmation and applicable written terms. The website alone does not create that arrangement.',
    },
    {
      heading: 'Governing law & contact',
      body: 'These Terms are governed by the laws of Florida, subject to any applicable mandatory rules of law. For questions, contact Elite Jet LLC at info@elitejetllc.com.',
    },
  ],
};
