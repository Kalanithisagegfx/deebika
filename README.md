# Deebika D — React Portfolio

A responsive developer portfolio built with React, Vite and CSS.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Contact form configuration

The form uses the included Node contact API and Resend. It sends the visitor's name, email, subject and message to `deebika02032005@gmail.com`, and sets the visitor's email as `reply_to`. The API key stays on the server.

1. Copy `.env.example` to `.env.local`.
2. Create a Resend sending API key and set `RESEND_API_KEY` in `.env.local`.
3. Verify a sending domain with Resend and set `CONTACT_FROM_EMAIL` to an address on that verified domain.
4. Set `CONTACT_ALLOWED_ORIGINS` to the comma-separated website origins allowed to submit the form. The example includes the two local Vite origins.
5. Start `npm run dev` and `npm run contact:server` in separate terminals.

`VITE_CONTACT_FORM_ENDPOINT` defaults to `/api/contact`; Vite proxies that path to the local Node API during development. In production, deploy `server/contact.mjs` with the server-side variables above and route `/api/contact` to it, or set `VITE_CONTACT_FORM_ENDPOINT` to the deployed API URL and allow the website origin. Never put the Resend key in a `VITE_` variable. The API returns success only after Resend accepts the message.

## Project cards

Project screenshot paths and actual repository/demo URLs are configured in `projectLinks` near the top of `src/App.jsx`. Place screenshots in `public/projects/` and set their paths to `/projects/filename.png`. Set `githubUrl` and `demoUrl` only to real project destinations. Empty values show disabled buttons until configured.

## Certificates

No certificate images or PDFs were present when the credentials section was added. Add the actual files and update its placeholder card in `src/App.jsx` with each certificate's title, issuing organization, completion date and view/download paths.

## Existing assets

The resume is served from `public/resume/deebika-resume.pdf`. The favicon is `public/favicon.svg`, and `public/og-image.png` is used for social sharing metadata.
