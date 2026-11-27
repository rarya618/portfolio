import type { Project, GDGEvent, Talk } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'tracksense',
    name: 'TrackSense',
    description:
      'An iOS music app built on Apple Music. It started as a way to check my listening stats and turned into a full player. Playback syncs across devices in real time, you can share a listening session with a 6-character code, and the app themes itself from the album art. There\'s a web dashboard for library stats too. I designed and built it on my own, from Figma to the App Store.',
    mode: 'Design + Engineering',
    tags: ['SwiftUI', 'MusicKit', 'React', 'Tailwind', 'Firebase', 'Claude Code'],
    url: 'https://tracksense.fm',
    designUrl: 'https://www.figma.com/design/fGNJmlirAUPAvan1Jmjf14/TrackSense',
    process: {
      shipped: [
        { src: '/projects/tracksense/now-playing.webp', alt: 'the tracksense player, coloured green from the album artwork, with playback controls, a speaker picker, lyrics and the queue' },
        { src: '/projects/tracksense/library.webp', alt: 'the library page: tiles for songs, albums, artists and playlists above recently played, with play counts' },      ],
      summary:
        'had the idea about three years ago because i kept having to open the mac app just to check my listening stats. only got around to building it last september. it was the perfect excuse to learn swift, and my process for learning anything is by doing. what was supposed to be a short project kept evolving into something no other app on the store does.',
      steps: [
        {
          number: 1,
          title: 'research & catalyst',
          body: 'used a lot of stats apps before jumping in. most were years out of date, too slow, and felt abandoned. last.fm scrobbling was an option but added an unnecessary dependency when apple\'s own musickit already exposed the data natively. that settled it. i just wanted something fast, native, and well-designed on my phone.',
          image: { src: '/projects/tracksense/songs.webp', alt: 'the songs list, a to z with play counts beside each song, an alphabet index down the side and the mini player above the tab bar', caption: 'play counts on every song, no mac needed.' },
        },
        {
          number: 2,
          title: 'design',
          body: 'jumped straight into figma before writing any swift. the first thing i designed was the landing page. initially a 3x3 grid for recents and top songs with a picker at the top to switch views. it looked clunky, caused loading issues, and needed workarounds i didn\'t want. redesigned it as a vertical scroll with five items per section and a see more button. that one change let me use system defaults throughout, improved loading, and removed all the workarounds.',
          image: { src: '/projects/tracksense/first-library.webp', alt: 'the first library page, a sideways-scrolling grid with a recents, songs, albums and artists picker', caption: 'before. the redesign is the library page under what shipped.' },
        },
        {
          number: 3,
          title: 'engineering & the pivot',
          body: 'built v1 around the system player. felt fine until i realised musickit doesn\'t expose queue items through it, which was a dead end for building anything beyond stats. switching to the application player runs a sandboxed environment inside the app separate from the system. it was disappointing at first, but it ended up being the right call. full control over playback and queue, a completely distinct experience from every other music app, and tapping a song from the dynamic island or lock screen opens tracksense instead of apple music. no other app does that. that\'s when it stopped being a stats app and became a music app powered by apple music. real-time sync runs on firebase realtime database, low latency, free to scale, and i already knew the sdk. integrating firebase into swift was a pain though. surprisingly little support out there for it.',
          image: { src: '/projects/tracksense/mini-player.webp', alt: 'the web mini player, coloured green from the album artwork, showing carry you home playing through earpods on an iphone, with a progress bar and playback controls', caption: 'the mini player on the web, controlling what\'s playing on the phone.', component: true },
        },
        {
          number: 4,
          title: 'auth',
          body: 'auth wasn\'t planned from the start. the app launched with firebase anonymous sign in, no login, no passwords, no friction. it worked until users told me they wanted to control their music from other devices. that\'s when i built auth codes, short codes you enter to sign in on a new device without a password. the codes are hashed and never stored in plain text. when you enter one, the hash is compared. the code is only visible once when it\'s created and disappears when you close the screen. regenerating a new one revokes the old one. recovery emails cover the case where someone loses access entirely. share codes go further, giving scoped access to your account so someone else can control playback without touching anything else. similar to permissions in google docs, but for your music.',
        },
      ],
      decisions: [
        'anonymous auth over traditional login. no passwords means no friction at sign up. auth codes and recovery emails handle the edge cases.',
        'application player over system player. was disappointed to make the switch, but it gave full queue control and made the app genuinely its own thing.',
        'firebase realtime database over firestore for live sync. latency matters when syncing playback state between devices in real time.',
        'musickit directly over last.fm scrobbling. faster, more accurate, and consistent with the rest of ios.',
        'vertical scroll over 3x3 grid. one redesign that fixed loading, removed workarounds, and made everything feel native.',
      ],
    },
  },
  {
    id: 7,
    slug: 'gdg-sydney',
    name: 'GDG Sydney',
    description:
      'The website and back office for GDG Sydney, including DevFest Sydney 2026, our annual conference. gdgsydney.com has the meetups, the speak form and the DevFest archive, with events, team and sponsors loaded live from Bevy. Behind it, app.gdgsydney.com is where organisers review talks, run volunteers and send every email, and where speakers sign in to manage their talks. I was the only developer, with 850+ commits across the two from June to November.',
    mode: 'Design + Engineering',
    tags: ['Astro', 'Next.js', 'React', 'Tailwind', 'Firebase', 'Resend'],
    url: 'https://gdgsydney.com',
    process: {
      shipped: [
        { src: '/projects/gdg-sydney/landing.webp', alt: 'the gdgsydney.com home page: learn. build. connect., two photos from meetups, and the next event with an rsvp button', desktop: true },
        { src: '/projects/gdg-sydney/speak-form.webp', alt: 'the speak page on gdgsydney.com, with why speak and what happens next beside the talk proposal form', desktop: true },
      ],
      summary:
        'devfest sydney is gdg sydney\'s annual conference, held on 10 october 2026 at torrens university. i built its website, and it grew into the system we ran the event on: speakers, volunteers, the schedule, and everything we needed on the day. after the event i folded it into the chapter\'s own site, so every meetup now runs on what we built for devfest.',
      steps: [
        {
          number: 1,
          title: 'call for speakers',
          body: 'the site launched in june with one job: the call for speakers. the form takes a talk, workshop or lightning talk proposal, sends a confirmation email through resend, and stores it in firestore. it opens and closes from a single setting, with a countdown to the closing date. people can send more than one proposal, for example a talk and a workshop.',
        },
        {
          number: 2,
          title: 'reviewing and confirming speakers',
          body: 'behind it is an admin panel, with google sign-in limited to the organisers. we review proposals there and accept or reject them. accepting someone and telling them are separate steps, so decisions and emails don\'t have to happen at the same time. accepted speakers get a link to confirm, then their free ticket, then a calendar invite for their session. only confirmed speakers show up on the public lineup and schedule. rejections go out once per person, listing every proposal they sent, and nobody who is speaking gets one.',
          image: { src: '/projects/gdg-sydney/admin-proposals.webp', alt: 'the talk proposals list in the admin, with each talk\'s track, status and next step: accept, send ticket, or send the acceptance or rejection email', caption: 'made-up seed data, not real speakers.', desktop: true },
        },
        {
          number: 3,
          title: 'volunteers and crew',
          body: 'volunteers sign up through their own form and confirm the same way speakers do. accepted volunteers become the crew: each one gets an area and a shift, and the roster exports to csv. the public crew page only shows volunteers who have confirmed and that an organiser has added to it.',
        },
        {
          number: 4,
          title: 'on the day',
          body: 'the last few weeks added what we needed at the venue. a job board for open roles and for attendees open to work, with every post approved first and sponsors\' roles listed first. a version of it for the screen at the venue that fits on one screen, scrolls itself when it fills up, and has a qr code to post a role. a page of starter guides for the builder\'s space. a feedback survey with an nps score, and a form for workshop credits when one workshop couldn\'t run as planned. after the event, speakers got a thank-you email with the photos and a link to claim a mug.',
        },
        {
          number: 5,
          title: 'one site for the chapter',
          body: 'gdg sydney already had its own website, an astro site where events, the team and sponsors load live from bevy so nobody updates it by hand. after devfest we had two sites and two sets of speakers, so i split them by what needs a server. everything that can be built ahead of time moved to gdgsydney.com: devfest became a section of it, with the 2026 lineup, schedule and speakers kept as an archive. the next.js app became the back office at app.gdgsydney.com, holding the admin, the form endpoints and the links in our emails. speakers became people with talks across events instead of a devfest list, past volunteers can be invited to any event, and meetup talks now go through the same review and confirmation as devfest ones.',
        },
        {
          number: 6,
          title: 'the speaker portal',
          body: 'speakers used to only hear from us by email. now they sign in with a link we email them and see every talk and proposal they\'ve sent, across devfest and meetups. they can edit their profile, keep talks saved for later, propose one to a meetup and send it to devfest the next year. a talk shows as under review until its decision email has actually gone, so the portal never tells someone before we do. the speak form on gdgsydney.com files into the same place, and agents can use it too: llms.txt explains how, and the page offers the form as a tool to browsers that support webmcp.',
          image: { src: '/projects/gdg-sydney/speaker-portal.webp', alt: 'the speaker portal: a speaker badge beside their agenda, with a keynote at devfest marked sent, accepted, confirmed and on stage, and a list of saved talks', caption: 'made-up seed data, not a real speaker.', desktop: true },
        },
      ],
      decisions: [
        'accepting and emailing as separate steps. decisions could be made and changed before anyone heard anything.',
        'confirm links behind a button, not on page load. email scanners open links automatically and would have confirmed people on their behalf.',
        'one rejection email per person, not per proposal. someone who sent three proposals gets one email that names all three.',
        'the crew is the volunteer list, not a copy. a roster is a few extra fields on each signup, and a copy would just be something else to keep in sync.',
        'the venue screen refreshes every 30 seconds instead of listening live. the job board holds private emails, so browsers can\'t read it directly.',
        'static where it can be, a server where it has to be. content lives on the astro site, and the next.js app keeps only what needs a server.',
        'the devfest 2026 archive is a frozen copy, not live from the back office. the event is over, so there\'s nothing to keep in sync.',
        'speakers sign in with a single-use emailed link, not a google account. most of them only sign in a couple of times a year.',
      ],
    },
  },
  {
    id: 2,
    slug: 'tailr',
    name: 'Tailr',
    description:
      'Paste in a job listing or its URL and Tailr uses the Claude API to pull out the skills, qualifications and tone it\'s asking for, ranked by importance. Upload your resume and it scores how well you match. I built it in Next.js.',
    mode: 'Design + Engineering',
    tags: ['Next.js', 'Claude API', 'TypeScript', 'Claude Code'],
    url: 'https://tailr.russal.dev',
    process: {
      summary:
        'built tailr because i kept struggling to isolate the right keywords from job listings: what actually matters versus what\'s boilerplate. it was also my first time using next.js, so i was learning the framework and solving a real problem at the same time. i was also using it the whole time i was building it, so i found problems straight away.',
      steps: [
        {
          number: 1,
          title: 'the problem',
          body: 'every job listing reads differently. some bury the real requirements in the middle of a wall of text, others front-load buzzwords that don\'t reflect what the role actually needs. manually reading through them to pull out what to emphasise on a resume takes too long and it\'s easy to miss things. i wanted something that pulled out what mattered and ranked it by how much it mattered for the role.',
        },
        {
          number: 2,
          title: 'building the keyword extractor',
          body: 'the core of tailr is a structured prompt to the claude api that returns a consistent json shape: technical skills, soft skills, required qualifications, nice-to-haves, industry domain, and a bonus: the company name and job title extracted directly from the listing. when a url is provided instead of pasted text, cheerio scrapes the page, strips out nav, headers, and footers, then cascades through a series of css selectors to isolate the actual job description content before passing it to the model. the prompt returns the same structure every time, so the front end can render it as is.',
        },
        {
          number: 3,
          title: 'adding the resume analyser',
          body: 'using tailr to analyse listings made the next gap obvious: once you know what a job is looking for, you still have to manually compare that against your resume. that was the part taking the most time. so i added a resume analyser alongside the keyword extractor. you upload your resume, tailr scores it against the extracted keywords, and returns a weighted breakdown: required qualifications count for 40% of the score, technical skills 30%, soft skills 15%, nice-to-haves 10%, industry domain 5%. it also gives three to five specific suggestions. i only thought to add this because i was using tailr myself.',
        },
        {
          number: 4,
          title: 'the pdf and docx approaches',
          body: 'the resume analyser needed to read files reliably. the first attempt used pdfparser, which couldn\'t read pdfs at all. it just returned nothing. switching to the claude api\'s native document support fixed it: pdfs are base64-encoded and sent directly, and the model reads them as-is without any extraction layer. docx files take a different path: mammoth extracts the raw text, which then gets sent as plain text in the prompt. that way people can upload whichever format they already have.',
        },
      ],
      decisions: [
        'structured json output over free-form text. the front end could rely on the shape instead of parsing whatever came back.',
        'cheerio for url scraping. stripping nav and boilerplate before sending to the model kept the context clean and reduced noise in the extraction.',
        'weighted scoring over a flat score. a single number doesn\'t tell you where the gaps are. a breakdown by category with suggestions tells you what to fix.',
        'native pdf reading over text extraction. sending base64 straight to the claude api was more reliable than the extraction library i tried, and a lot less code.',
        'using it myself the whole time. i ran tailr on real job listings while building it, and the resume analyser only exists because of that.',
      ],
    },
  },
  {
    id: 3,
    slug: 'dermanote',
    unlinked: true,
    name: 'DermaNote',
    tagline: 'an ios app for tracking psoriasis flares over time.',
    description:
      'An iOS app for tracking psoriasis flares over time. You do a quick daily check-in with a custom intensity slider, log symptoms and photos, and tick off treatment tasks. The history view has a calendar heatmap and 30-day trend charts. Runs on Firebase.',
    mode: 'Design + Engineering',
    tags: ['SwiftUI', 'Swift Charts', 'Firebase'],
    url: undefined,
  },
  {
    id: 4,
    slug: 'checkpad',
    name: 'Checkpad',
    description:
      'Event check-in for meetups, first built for GDG chapters. Attendees scan one QR code at the door instead of digging through their email for a ticket. It has run 14 events and checked in 1,040 people. I\'ve rebuilt it from scratch as Checkpad, with a new design and backend, now live at checkpad.app.',
    mode: 'Design + Engineering',
    tags: ['Astro', 'React', 'Tailwind', 'Firebase', 'Figma', 'Claude Code'],
    url: 'https://checkpad.app',
    designUrl: 'https://www.figma.com/design/PDbJHFMHYOi45MJd5ro6Lp/Checkpad',
    process: {
      shipped: [
        { src: '/projects/checkpad/event-analytics.webp', alt: 'event analytics: 41 people came, 4 of them walk-ins, with check-ins split into pre-registered and walk-ins and broken down by ticket type', desktop: true },
      ],
      summary:
        'a friend at [gdg sydney](/community) was venting about how painful bevy\'s check-in was. i came up with a fix and had the core working in two hours. it went on to run check-in at 14 events across two gdg chapters, and i\'ve now rebuilt it from scratch as checkpad so any meetup can use it.',
      steps: [
        {
          number: 1,
          title: 'the problem with bevy',
          body: 'bevy\'s check-in makes staff scan each attendee\'s own qr code, from a pdf the attendee has to find and download from their email. meetup signups don\'t have a qr code at all, so they get checked in by hand, and so do walk-ins. people spent a lot of time at the door just hunting for the code. the fix was to flip it. one qr code at the entrance for everyone: scan it, enter your email, and the app does the rest. if you\'re registered, you\'re checked in. if not, you add your name and you\'re registered and checked in on the spot.',
          image: { src: '/projects/checkpad/qr-code.webp', alt: 'the venue display: the event name beside one qr code for the whole event, with scan to check in and the event link', desktop: true },
        },
        {
          number: 2,
          title: 'building it',
          body: 'the core, a real-time database and a dashboard, took two hours. after that came google sign-in, roles, bevy csv import and walk-in registration. walk-ins get numbered tickets, and a firebase transaction hands out each number, so several staff phones can add walk-ins at once without two people getting the same ticket. i also used material ui for the first time, as a challenge. i won\'t again: it made simple things harder than tailwind does.',
          image: { src: '/projects/checkpad/attendees-dashboard.webp', alt: 'attendees dashboard showing 41 of 109 checked in, split into pre-registered and walk-ins, above the attendee list with numbered walk-in tickets', caption: 'made-up seed data, not real attendees.', desktop: true },
        },
        {
          number: 3,
          title: 'iterating after the first event',
          body: 'running it at a real event showed two problems. checking in a pre-registered attendee took two steps, which confused people at the door, so i cut it to one. and staff struggled to match people to their name badges, so the confirmation screen now shows the attendee\'s name in large text and asks them to show it to staff. a small change that made badge handoff a lot faster. the merch draw came out of real events too. it started as a way to get people to check in, and now it\'s how every event ends.',
        },
        {
          number: 4,
          title: 'scaling across chapters',
          body: 'i built it for more than one chapter from the start. each chapter is a team that creates and runs its own events and only sees its own. i got gdgcheckin.com so the app wasn\'t tied to one city. by october 2026 it had run 14 events for 2,595 registered attendees, with 1,040 check-ins and 461 walk-ins registered at the door.',
        },
        {
          number: 5,
          title: 'rebuilding it as checkpad',
          body: 'the first version proved the idea but was hard to grow, so i rebuilt it from scratch as checkpad, for any meetup rather than just gdg. this time every screen was designed in figma before any code, including the empty, error and phone states. it\'s two apps sharing one design package: an astro site for attendees and a react dashboard for organisers. it moved from realtime database to firestore, check-ins now go through an api on the server, and the database rules keep each team to its own events. sign-in is google or an emailed link, with no passwords. it has end-to-end, rules and load tests. both apps are live, and moving the old events across is next.',
        },
      ],
      decisions: [
        'flip the qr flow. one qr at the door instead of one per attendee. solved the pdf email problem entirely.',
        'firebase transactions for walk-in numbering. prevents duplicate ticket numbers when several phones add walk-ins at once.',
        'hand-rolled csv parser. no external dependency, handles bevy\'s quoting edge cases without surprises.',
        'name on the confirmation screen. made badge handoff a lot faster at the door.',
        'material ui over tailwind. used it as a challenge. went back to tailwind for checkpad.',
        'design first for checkpad. every screen was in figma before any code, including the empty, error and phone states.',
        'firestore over realtime database for the rebuild. rules apply per document, and it can look attendees up by email without loading a whole event.',
        'check-ins on the server. an attendee only ever gets back their own confirmation, never the attendee list.',
      ],
    },
  },
  {
    id: 5,
    slug: 'storia',
    name: 'Storia',
    tagline: 'a writing tool for screenwriters to develop their stories.',
    description:
      'A tool for screenwriters to develop their stories. It has a block-based editor, folders and projects to keep things organised, and Firebase auth. I designed it for both web and mobile.',
    mode: 'Design + Engineering',
    tags: ['React', 'TypeScript', 'Tailwind', 'Firebase'],
    url: undefined,
  },
];

export const STACK = [
  'SwiftUI', 'React', 'Next.js', 'TypeScript',
  'Firebase', 'MusicKit', 'Tailwind', 'Python', 'Claude Code', 'Figma',
];

export const TECH_URLS: Record<string, string | undefined> = {
  SwiftUI: 'https://developer.apple.com/xcode/swiftui/',
  MusicKit: 'https://developer.apple.com/musickit/',
  React: 'https://react.dev',
  'Next.js': 'https://nextjs.org',
  Astro: 'https://astro.build',
  Resend: 'https://resend.com',
  Firebase: 'https://firebase.google.com',
  TypeScript: 'https://www.typescriptlang.org',
  Tailwind: 'https://tailwindcss.com',
  'Material UI': 'https://mui.com',
  'Claude API': 'https://anthropic.com',
  Python: 'https://python.org',
  'Claude Code': 'https://claude.ai/code',
  'Swift Charts': 'https://developer.apple.com/documentation/charts',
  Figma: 'https://figma.com',
};

export const GDG_EVENTS: GDGEvent[] = [
  {
    id: 1,
    title: 'burnout to boardroom: architecting your ai c-suite with vertex ai',
    description: 'my first event as solo host, on using vertex ai to build an ai c-suite for your organisation. i did all the visual design: banner, thumbnail and presentation.',
    assets: {
      banner: '',
      thumbnail: '',
      presentation: '',
    },
  },
  {
    id: 2,
    title: 'from prompt to product: build an ai shopping assistant in minutes',
    status: 'rescheduled',
    description: 'an event on building an ai shopping assistant quickly with google\'s tools. it got cancelled and will be rescheduled.',
    assets: {
      banner: '',
      thumbnail: '',
    },
  },
  {
    id: 3,
    title: '"i build with ai, and so can you": a gemini x android studio workshop',
    description: 'a hands-on workshop on using gemini in android studio. i looked after the speakers flying in from melbourne, and it\'s where [checkpad](/project/checkpad) debuted. good turnout.',
    assets: {
      banner: '',
      thumbnail: '',
      presentation: '',
    },
  },
  {
    id: 4,
    title: 'ai always compiles: is your organisation shipping those results?',
    role: 'instructor',
    description: 'a talk and workshop on why adopting ai often doesn\'t turn into real output for organisations. i organised a speaker who flew in from dallas and ran the hands-on workshop myself.',
    assets: {
      presentation: '',
      video: '',
    },
  },
  {
    id: 5,
    title: 'build with ai: build a resume reviewer with google ai studio',
    description: 'a workshop where attendees built a working resume reviewer in google ai studio. i did all the visual design: banner, thumbnail, presentation and a display video.',
    assets: {
      banner: '',
      thumbnail: '',
      presentation: '',
      video: '',
    },
  },
];

export const TALKS: Talk[] = [
  {
    id: 1,
    title: 'how does firebase know i closed my laptop?',
    event: 'devfest melbourne 2026',
    description: 'a talk on presence with the firebase realtime database: how an app knows who\'s online, and how it finds out when someone isn\'t. it covers .info/connected, the ondisconnect handlers the server runs when a client drops, and a heartbeat for the quiet cases, like wi-fi cutting out or a laptop lid closing, where the connection never says goodbye. the demo is still live. open it in a few tabs, then close one and watch it drop.',
    links: [
      { label: 'demo', url: 'https://presence-talk-demo.web.app' },
      { label: 'code', url: 'https://github.com/rarya618/firebase-presence-talk' },
    ],
  },
];

export const CONSULTING: {
  pitch: string;
  availability: string;
  forWho: string;
  services: { label: string; detail: string; proof?: string }[];
  process: { step: string; title: string; body: string }[];
} = {
  pitch: 'i take on contract work for founders and teams who need an engineer but aren\'t ready for a full-time hire.',
  availability: 'currently accepting new clients',
  forWho: 'usually early-stage startups, solo founders and small teams who need to move fast. i can build something from scratch, work in your existing codebase, or just help you make a technical call.',
  services: [
    { label: 'full-stack web', detail: 'React · TypeScript · Firebase', proof: 'gdg-sydney' },
    { label: 'iOS development', detail: 'SwiftUI · MusicKit · App Store', proof: 'tracksense' },
    { label: 'firebase / backend', detail: 'auth · realtime DB · cloud functions', proof: 'checkpad' },
    { label: 'technical advisory', detail: 'stack choices · architecture · code review' },
  ],
  process: [
    { step: '01', title: 'discovery', body: 'a short call about the problem, what you\'ve tried, and what you want to end up with. no commitment.' },
    { step: '02', title: 'proposal', body: 'a written scope with deliverables, a timeline, and a fixed or hourly rate.' },
    { step: '03', title: 'delivery', body: 'i build it with you, ship it, and hand it over. i\'m still around for questions after.' },
  ],
};

export const CONTACT = {
  email: 'hello@russal.dev',
  github: 'https://github.com/rarya618',
  linkedin: 'https://linkedin.com/in/rarya618',
  resume: '/resume.pdf',
};
