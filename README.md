# Intellia360 AEIS

Premium landing page for the **Intellia360 AEIS Exam Preparation Programme**.

## Stack
- Next.js 15 App Router · React 19 · TypeScript
- Tailwind CSS 4 (design tokens in `src/app/globals.css` → `@theme`)
- Framer Motion (respects the visitor's reduced-motion setting via `MotionProvider`)
- Lucide React icons · Plus Jakarta Sans via `next/font`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Structure

```
src/
  app/            layout.tsx (metadata, font), page.tsx, globals.css, icon.svg
  config/site.ts  site name, nav links, contact email, enquiry endpoint, socials
  data/programme.ts  all page copy (features, curriculum, journey, FAQs…)
  lib/enquiry.ts  enquiry validation + submission
  components/
    layout/       Navbar, Footer
    sections/     Hero, Introduction, WhatIsAEIS, WhyChooseUs, Curriculum,
                  LearningJourney, TargetStudents, ParentBenefits, FAQ, FinalCTA
    forms/        EnquiryForm
    ui/           Button, SectionHeading, FeatureCard, Reveal, Logo, MotionProvider
public/images/    locally stored photography
```

## Configuration (environment variables)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for Open Graph metadata |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Verified admissions email (defaults to the placeholder `admissions@intellia360.com`) |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | URL that accepts a JSON `POST` of the enquiry form |
| `NEXT_PUBLIC_SOCIAL_FACEBOOK` / `_INSTAGRAM` / `_LINKEDIN` / `_YOUTUBE` | Social links – only rendered when set |

### Enquiry form
The form validates on the client. When `NEXT_PUBLIC_ENQUIRY_ENDPOINT` is **not** set, it does not pretend
to submit: it tells the visitor the details were not sent and offers a pre-filled email instead.
Once an endpoint is configured, the form POSTs:

```json
{ "name": "", "email": "", "level": "Primary 4", "type": "demo | counsellor | general",
  "message": "", "consent": true, "source": "aeis-homepage", "submittedAt": "ISO date" }
```
A `2xx` response shows the success state; anything else shows an error with the email fallback.

## Photography credits
All images are stored locally in `public/images/`. They are used under the free Pexels and Unsplash licences, which do not require attribution; the credits are recorded here for reference.

| File | Photographer | Source |
| --- | --- | --- |
| `hero-graduate.jpg` | kaboompics | [Pexels](https://www.pexels.com/photo/a-young-graduate-holding-her-diploma-8106662/) |
| `cta-diploma.jpg` | Pavel Danilyuk | [Pexels](https://www.pexels.com/photo/photo-of-person-holding-graduation-cap-and-diploma-7944064/) |
| `student-studying.jpg` | Vitaly Gariev | [Unsplash](https://unsplash.com/photos/young-boy-with-glasses-writing-at-desk-with-books-4bQR_VC9c-w) |
| `graduate-portrait.jpg` | Sebastian Latorre | [Unsplash](https://unsplash.com/photos/a-woman-in-a-cap-and-gown-holding-a-diploma-zA2xdNrE3Gk) |
| `young-graduate.jpg` | noor vasquez photo | [Unsplash](https://unsplash.com/photos/a-young-boy-in-a-graduation-gown-and-cap-sveIKr5BHW0) |

Replace with approved brand photography when available (keep the same filenames, or update the imports).

## Before launch
- Set `NEXT_PUBLIC_CONTACT_EMAIL` to the verified admissions address and connect `NEXT_PUBLIC_ENQUIRY_ENDPOINT`.
- Confirm delivery format and programme details with the academic team.
- Verify AEIS eligibility and examination information against official MOE/SEAB sources.

The site presents Intellia360 as an independent preparation provider and makes no promise of admission or placement.
