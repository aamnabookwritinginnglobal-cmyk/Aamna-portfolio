# Aamna-portfolio

React and TypeScript portfolio using the existing Next.js App Router. All nine pages and the inquiry endpoint run in one Node process. No separate Express process is required.

## Run locally

Use Node 22.16+ or 24 LTS. Run `npm ci` once and `npm run dev`. On the existing Windows workstation, `.\start.cmd` starts the app with the bundled Node runtime.

## Content and email

- `data/profile.ts` holds contact information, employment dates and concurrent roles. Set the shared employment start month only after confirming it for both roles. Direct entry and refresh work through Next.js routing on the Node host. Add actual public contact details there and social profiles in `data/socialLinks.ts`. The footer hides missing entries.
- `data/projects.ts` contains the five supplied website URLs and campaign data. Add verified project roles, descriptions, technology and campaign materials here.
- `data/technologies.ts` lists the tools used by this project. Publish personal skills only after confirming proficiency.
- `public/projects` contains local WebP captures. The full-page captures are scrollable inside the cards, and clicking a preview opens the live site. Run `node tests/capture.cjs` with Chrome installed to refresh the desktop and mobile full-page captures.
- The About visual is an original generated static render. The hero renders an original procedural neural core in Three.js, with a lightweight fallback for reduced motion or unsupported WebGL.

Copy `.env.example` to `.env.local` and set the final HTTPS `SITE_URL`, a Resend API key, a verified `CONTACT_FROM` sender and the real `CONTACT_TO` inbox. Keep environment files out of version control. Without these settings, the form reports that email delivery requires configuration.

## Verify and deploy

Run `npm run lint`, `npm run build` and `npm test`. Run `node tests/scrollable.cjs` to verify the ten full-page views, scroll gestures, and footer. The browser tests expect the local server on port 3000 and Chrome installed. Set `TEST_URL` to verify a different origin.

Deploy to a Node-compatible Next.js host and run `npm start` for a self-hosted production build. Use a reverse proxy that overwrites the forwarded client-IP header and enforces request-size limits. The included limiter stores counters per process. Use a shared limiter for deployments with multiple server instances. Verify actual mailbox receipt after configuring the email provider.
