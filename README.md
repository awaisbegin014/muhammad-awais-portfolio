# Muhammad Awais, portfolio

The source for [muhammad-awais-dev.vercel.app](https://muhammad-awais-dev.vercel.app).

Each project on the page follows one real action, such as closing an issue or submitting answers, from the interface through the server to the database. Every step links to the lines of code that do the work.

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

## Project structure

```text
src/
  app/
    api/ask/route.ts       Answers the questions in the hero
    api/contact/route.ts   Sends contact form messages
    globals.css            Design tokens and shared styles
    opengraph-image.tsx    Image shown when the site is shared
    page.tsx               Page layout
  components/
    LiveStack.tsx          The working three-layer app in the hero
    RequestTrace.tsx       The scroll-driven project walkthrough
    Timeline.tsx           The experience chart
    PageLoad.tsx           Real load timing for the current visit
  data/
    answers.ts             Questions and answers for the hero
    portfolio.ts           Projects, experience, skills and education
    traces.ts              The steps in each walkthrough
public/
  projects/                Project screenshots
  resume.pdf
```

## Editing content

Page content lives in `src/data/portfolio.ts` and the walkthroughs in `src/data/traces.ts`.

Code links in `traces.ts` are pinned to a commit in each project's repository, so later changes there don't shift the line numbers. To point at newer code, update the commit hash and check the line ranges.

## Design notes

Blue, green and amber always mean interface, server and data. They are defined once in `globals.css`, and the same meaning carries through the walkthroughs, the load timing and the skills list. Labels always accompany the colors.

Animation is CSS plus a small scroll hook, with no animation library. It respects the reduced-motion setting, and all content except the hero's answers is readable without JavaScript.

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
