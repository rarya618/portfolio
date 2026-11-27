# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, none of them asked to do anything up front:

- **Engineers and peers.** Developers who find Russal through a talk, GDG Sydney or GitHub. They want to see how Russal builds: the problems, the pivots, the trade-offs.
- **Hiring and engineering leads.** People who already have Russal's name and are checking them out quietly. The site never addresses them directly and never signals that Russal is job hunting.
- **Consulting clients.** Founders, early-stage startups and small teams who need a senior engineer on contract but aren't ready for a full-time hire.

## Product Purpose

russal.dev shows Russal Arya, a Sydney-based software engineer, and their work. It succeeds when a visitor leaves knowing what Russal has shipped and how they think while building, and when a prospective client can see that the work backs up the consulting offer.

It is a showcase, not a job-search page. Don't add open-to-work wording, "available for hire" banners or recruiter-facing calls to action.

## Positioning

An engineer first: Russal ships production iOS and web apps, mostly solo, and design is a real strength alongside that. Case studies tell what actually happened, including the dead ends: the MusicKit system-player pivot, the PDF parser that read nothing, the Checkpad rebuild. Projects have real users and real numbers (for example Checkpad: 14 events, 1,040 check-ins). Community work (organising GDG Sydney, building the site DevFest Sydney 2026 and every meetup run on) shows that the things Russal builds get used.

## Operating Context

- People arrive from talks, GDG Sydney events, GitHub, LinkedIn, or a direct link to a project or case study, so deep links (`/project/:slug`) matter as much as the home page.
- Routes: home (work, about, community, contact), `/project/:slug` case studies, `/community` (GDG Sydney events), `/speaking` (talks), `/consulting`.
- Résumé at `/resume.pdf`; contact via hello@russal.dev, GitHub and LinkedIn.

## Capabilities and Constraints

- React 19 + Vite SPA on Firebase Hosting; every route sets its own title, description, canonical and Open Graph tags. Update `public/sitemap.xml` when routes or projects change.
- All copy lives in `src/data.ts`, written from the long-form notes in `content/*.md`.
- Consulting is a real offer ("currently accepting new clients") with a page at `/consulting`. Right now it is linked only from the footer. How prominent it should be is still open.
- `/speaking` joins the main nav once it lists 3 or more talks (it has 1 now).
- Planned: a short page for each tool or technology mentioned in prose (Firebase, MusicKit, Figma…). Prose links will point to those pages once they exist.

## Brand Commitments

- Name written lowercase: "russal arya". Body copy in `data.ts` is lowercase prose.
- Voice: first person, plain and specific, honest about mistakes. No hype.
- No em-dashes in copy; use a comma or a middle dot (·).
- Inline links in prose point only to pages on russal.dev. External links are fine in tag lists, "view ↗" project links and the footer.
- Nothing purely decorative: every element earns its place by doing something.

## Evidence on Hand

- Shipped projects with live URLs: TrackSense (tracksense.fm, App Store), Checkpad (checkpad.app), GDG Sydney & DevFest (gdgsydney.com and its back office app.gdgsydney.com, which DevFest Sydney 2026 ran on; 850+ commits across both repos, sole developer), Tailr (tailr.russal.dev). DermaNote has no public URL.
- Case-study images in `public/projects/`; Checkpad Figma file linked from its case study.
- GDG Sydney events in `GDG_EVENTS`; one talk (DevFest Melbourne 2026, Firebase presence) with a demo and code.
- No testimonials, client logos or consulting case studies exist yet. Don't invent them.
- Don't include: the NDA-protected contract work for a US screenwriting platform; the name of the GDG on Campus UTS chapter; the old Checkpad app's database rules. Don't invent projects or inflate numbers.

## Product Principles

1. The work speaks. Judge every section by how well it shows Russal and what they've built, not by what a recruiter's checklist asks for.
2. Tell what actually happened. Real numbers, real pivots, real trade-offs over polished claims.
3. Engineering leads, with design alongside. Show both, and make clear the products ship and get used.
4. Keep readers on the site. Prose links go inward, and outbound links sit where people expect them.
5. Earn every element. Nothing on the page is there just for looks.
