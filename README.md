# Muhammad Awais, portfolio

The source for [muhammad-awais-dev.vercel.app](https://muhammad-awais-dev.vercel.app).

Each project page follows one real action from the interface through the server to the data, with links to the lines of code that do the work.

## Stack

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS
- Resend for the contact form
- Vercel for hosting

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run test:contact` | Tests the contact API without sending email |
| `npm run build` | Creates a production build |

## Pages

| Route | Content |
| --- | --- |
| `/` | Introduction, selected projects, experience, skills, education, community and awards |
| `/projects` | Every project |
| `/projects/[slug]` | The problem, what I built, one decision and a request followed through the code |
| `/contact` | Contact form with a live preview of the request it sends |

## Project structure

```text
src/
  app/                     Routes, metadata and the contact API
    globals.css            Colors, shared styles and animations
  components/
    GitGraph.tsx           Experience drawn as a Git history
    RequestTrack.tsx       The steps of one request through a project
    RequestPreview.tsx     Live preview of the contact request
    ProjectShot.tsx        Screenshot that moves between the list and a project page
  data/
    portfolio.ts           Contact details, jobs, skills, education and community
    projects.ts            Project pages
    traces.ts              The steps in each request walkthrough
public/
  projects/                Project screenshots
  resume.pdf
```

## Editing content

All content lives in `src/data`. Adding an entry to `projects.ts` creates its page.

Walkthroughs in `traces.ts` should only link to code I wrote. The links are pinned to a commit in each repository, so later changes there don't shift the line numbers. To point at newer code, update the commit hash and check the line ranges.

## Design notes

Backgrounds are white, off-white and four pastels. Blue, green and yellow always mean interface, server and data, and a label always goes with the color. Each pastel has a deeper shade for text and lines.

Page changes use React's `<ViewTransition>`. Other animation is CSS plus one small hook. Everything respects the reduced-motion setting, and the content stays readable without JavaScript.

## Email delivery

Visitors fill in the contact form and click **Send message**. The form posts to `POST /api/contact`, which sends the email through Resend on the server. Visitors stay on the portfolio and do not need Gmail, an email app, or a Resend account. The button shows a sending state, and the form clears only after the provider accepts the email. Errors preserve the visitor's message and allow another attempt.

For direct server-side email delivery:

1. Create a [Resend API key](https://resend.com/api-keys) and [verify your sending domain](https://resend.com/domains).
2. For local development, copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`.
3. Set `CONTACT_FROM_EMAIL` to a sender on that verified domain, for example `Muhammad Awais Portfolio <contact@your-verified-domain.com>`. Do not use the visitor's address or your Gmail inbox as this sender.
4. Restart the development server after setting these variables.
5. For Vercel, open the project's **Settings → Environment Variables**, add both values for the environments you use (Production and, if needed, Preview), then redeploy. Local `.env.local` values are not automatically available in production.
6. Submit a message from the deployed form and check `awaisshaikhcs786@gmail.com`, including Spam, to confirm delivery. Provider acceptance alone cannot guarantee inbox placement.

The form always submits directly to the server. `GET /api/contact` remains available as a configuration readiness check; `directDelivery: true` means both server variables are present, not that their credentials or deliverability have been verified. Missing configuration returns HTTP 503 with an honest error and never opens Gmail or claims success. Server logs identify missing configuration and provider rejection status without exposing credentials or message contents.

The API only sends to `awaisshaikhcs786@gmail.com`, uses the visitor's address for replies, validates inputs, limits message length, rejects cross-origin browser submissions and honeypot values, and applies best-effort in-memory throttling per server instance. For larger traffic, use a shared distributed rate limiter. Credentials stay on the server and must never use a `NEXT_PUBLIC_` prefix or be committed to Git.

The provider request follows the [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email). The separate email-address links still offer Gmail compose through `src/lib/email.ts`; the contact form never uses them.
