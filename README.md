# Muhammad Awais, portfolio

The source for [awaisshaikh.com](https://www.awaisshaikh.com).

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
| `npm run resume` | Prints `resume/resume.html` to `public/resume.pdf` |

## Theme: the build pipeline

The site is built around one idea: code is written, built, tested and shipped. Keep it quiet. The theme shows in small details, not in large illustrations.

Keep to these rules when changing anything:

1. **One color family and one accent.** Use the tokens in `globals.css`. The accent marks links, key words and whatever is active. Visitors can choose from five accents, so errors use `alert`, which never changes. To add one, list it in `src/data/theme.ts` and give it a light and a dark value in `globals.css`. Dark mode gives the same tokens softer, deeper values, so never write a color straight into a component.
2. **One box.** Every card and frame uses the `panel` utility: same border, corner and fill.
3. **One job per page.** The home page is a preview: two featured projects and the jobs at a glance. Details belong on their own pages, so nothing is repeated in full.
4. **One frame.** Every page has the same menu and opens with `PageHeading`. The menu is a sidebar on computers, a top bar on tablets and a bottom bar on phones.
5. **One kind of icon.** Icons are 12 by 12 pixel grids in `PixelIcon.tsx`, in ink and accent.
6. **No mascot.** The name is the logo, and the browser tab shows a pixel terminal prompt.
7. **Plain labels.** Menu items stay as ordinary words. The theme belongs in the small details.

Bricolage Grotesque is for headings, Instrument Sans for text and JetBrains Mono for real code and labels only.

On phones, anything that runs left to right on a computer runs top to bottom instead, and buttons are large enough to tap. Check changes at 320, 375, 768 and 1024 pixels wide.

## Pages

| Route | Content |
| --- | --- |
| `/` | Introduction, the four stages, two featured projects and jobs at a glance |
| `/projects` | Every project |
| `/projects/[slug]` | The problem, what I built, one decision and a request followed through the code |
| `/experience` | Jobs drawn as a Git history, and my public GitHub commits |
| `/about` | Background, skills, education, community and awards |
| `/contact` | Contact form with a live preview of the request it sends |

## Project structure

```text
src/
  app/                     Routes, metadata and the contact API
    globals.css            Theme tokens, shared styles and animations
  components/
    Pipeline.tsx           The four stages on the home page
    PixelIcon.tsx          The icon set
    Sidebar.tsx            The frame around every page
    ThemeToggle.tsx        Light and dark switch. The choice is saved in the browser
    AccentPicker.tsx       Five accent colors to choose from, also saved in the browser
    FeaturedProject.tsx    Projects on the home page, with a screenshot
    JobLog.tsx             Jobs on the home page as Git output, one square per month
    GitHubActivity.tsx     Real public commits, one square a day, refreshed daily
    DemoClip.tsx           Short clip of a project in use
    GitGraph.tsx           Experience drawn as a Git history
    RequestTrack.tsx       The steps of one request through a project
    RequestPreview.tsx     Live preview of the contact request
  data/
    portfolio.ts           Contact details, jobs, skills, education and community
    projects.ts            Project pages
    traces.ts              The steps in each request walkthrough
public/
  projects/                Project screenshots
  resume.pdf
```

## Editing content

All content lives in `src/data`. Adding an entry to `projects.ts` creates its page. Set `featured` on a project to show it on the home page, and `demo` to show a clip on its page.

The resume is `resume/resume.html`. Edit it, then run `npm run resume`. Keep it to one page.

The commit squares come from the public GitHub search API. Setting `GITHUB_TOKEN` is optional and only raises its request limit.

Walkthroughs in `traces.ts` should only link to code I wrote. The links are pinned to a commit in each repository, so later changes there don't shift the line numbers. To point at newer code, update the commit hash and check the line ranges.

Page changes use React's `<ViewTransition>`. Other animation is CSS plus one small hook. Everything respects the reduced-motion setting.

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
