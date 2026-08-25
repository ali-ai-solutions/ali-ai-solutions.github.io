# Ali AI — AI Consultant & AI Solutions Specialist

A premium, 3D-accented marketing site for Ali, an AI Consultant. Built with
React + TypeScript + Vite, Tailwind CSS v4, React Three Fiber (Three.js) and
Framer Motion, and deployed for free on GitHub Pages via GitHub Actions.

## Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D:** Three.js via `@react-three/fiber` + `@react-three/drei`
- **Motion:** Framer Motion (reveal animations, magnetic buttons, custom cursor)
- **Forms:** React Hook Form
- **Icons:** lucide-react
- **Hosting:** GitHub Pages (static), deployed by `.github/workflows/deploy.yml`
- **Contact form backend:** a small Cloudflare Worker (`worker/`) that relays
  submissions to [Resend](https://resend.com) — see `worker/README.md`. GitHub
  Pages can't run a backend itself, so this is intentionally a separate,
  minimal service.

## Local development

```bash
npm install
npm run dev
```

To test the contact form locally against the real backend, see
`worker/README.md` and create a `.env.local` (gitignored) with:

```
VITE_CONTACT_API_URL=http://localhost:8787
```

## Editing content

Nearly all copy, contact details, nav links, services, process steps, etc.
live in one file: [`src/lib/constants.ts`](src/lib/constants.ts). Edit there
first.

## Replacing Ali's photo

Ali's photo appears as a small circular badge floating over the hero's 3D
scene, rendered by [`src/components/sections/AliPortrait.tsx`](src/components/sections/AliPortrait.tsx).
The image file itself lives at `public/images/ali-hero-badge.png` — a
pre-cropped circular cutout with a transparent background, shown with
`object-contain` so it's never cropped further.

To update the photo, replace that file (keep the same filename, and ideally
keep it as a transparent circular PNG so it drops in cleanly) — no code
changes needed. Because every place that shows Ali's photo renders
`<AliPortrait />`, this is the only file that ever needs editing.

The About section shows a different visual — a small "neural network" 3D
scene (`src/components/three/NeuralNetwork.tsx` + `AboutScene.tsx`), not a
photo, following the same lazy-load / WebGL-fallback / reduced-motion
pattern as the hero's 3D scene.

## Case study card visuals

The three cards in the "Selected AI Solutions" section
([`src/components/sections/Projects.tsx`](src/components/sections/Projects.tsx))
use original, hand-built UI mockups — not real screenshots of n8n or any
specific AI receptionist product — see
[`src/components/sections/ProjectMockups.tsx`](src/components/sections/ProjectMockups.tsx).
This is intentional: showing another company's actual branded interface
under "case studies" would risk implying a partnership or completed client
work that doesn't exist. Each card is clearly labeled "Concept" and the
copy in `PROJECT_PLACEHOLDERS` (in `constants.ts`) is written to describe
the type of system, not a specific vendor. Swap in real screenshots there
once real case studies exist.

## Contact form & email delivery

The inquiry form (`src/components/form/InquiryForm.tsx`) posts to a Cloudflare
Worker URL configured via the `VITE_CONTACT_API_URL` build-time env variable
(read in `src/lib/constants.ts`). The worker validates the submission and
sends it through Resend to **alijoyiaofficial.pk@gmail.com**, with the
submitter's email set as `reply-to` so Ali can just hit reply.

**This requires one-time setup** — full instructions in
[`worker/README.md`](worker/README.md):

1. Create a free Resend account, verify a sending domain, get an API key.
2. Create a free Cloudflare account, deploy the worker (`cd worker && npm install && npx wrangler login && npm run secret:resend && npm run deploy`).
3. Set the deployed worker URL as a GitHub Actions repository **variable**
   named `VITE_CONTACT_API_URL` (Settings → Secrets and variables → Actions →
   Variables) so it gets baked into the production build.

Until that's done, the form still works end-to-end from a UX standpoint —
validation, loading state, honeypot spam protection — but submissions will
show the "Something went wrong" error state instead of sending, since there's
nowhere to send them yet. This has been verified locally with a mocked
endpoint; it has not been exercised against a real Resend account, since that
requires credentials only you can create.

Front-end spam protection: a hidden honeypot field, plus a minimum-fill-time
check (rejects submissions completed in under 1.5s). The worker re-validates
everything server-side too.

## Deploying to GitHub Pages

The included workflow (`.github/workflows/deploy.yml`) builds and deploys on
every push to `main`, and auto-detects the correct base path:

- If the repo is named `<username>.github.io`, it builds with base `/`.
- Otherwise it builds with base `/<repo-name>/`.

### One-time setup

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. (Optional) Add the `VITE_CONTACT_API_URL` repository variable as described
   above, so the deployed form actually sends email.
4. Push to `main` — the workflow builds and deploys automatically. The Pages
   URL appears in the workflow run summary and in Settings → Pages.

### Exact commands to push

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

(If the repo already exists remotely, skip `git init`/`remote add` as needed.)

### Verifying after deploy

- Open the Pages URL and confirm the hero 3D scene renders, nav links scroll
  correctly, and the mobile menu works.
- Check the browser console for errors.
- Submit the contact form once `VITE_CONTACT_API_URL` is configured, and
  confirm an email arrives.

## Build & quality checks performed

- `npm run build` (TypeScript project build + Vite production build) — passes
  cleanly.
- `npm run lint` (oxlint) — no errors; a handful of stylistic warnings remain
  around intentional one-time randomness in `useMemo` (particle/node
  positions) and a ref read inside a form submit handler — both standard,
  safe patterns.
- Verified in a real Chromium browser via Playwright: hero, about, services,
  solutions, process, contact form (empty-state validation, error state,
  success state), footer, mobile layout (390px), mobile menu, and keyboard
  focus states — no console errors in any of these.
- 3D hero includes a non-WebGL fallback (a soft glow) and respects
  `prefers-reduced-motion` throughout (3D rotation, scroll reveals, cursor,
  magnetic buttons all reduce or disable).

## Remaining optional improvements

- Real testimonials, case studies and client logos once available (the site
  intentionally ships with elegant, clearly-labeled placeholders instead of
  fabricated ones).
- Cloudflare Turnstile or a Cloudflare Rate Limiting rule on the worker for
  stronger spam protection than the honeypot/timing check alone.
- A real `sitemap.xml` and canonical URL once the final Pages URL (or custom
  domain) is known — a reminder comment is already in `index.html`.
