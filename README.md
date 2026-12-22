# Ayush Devani portfolio

Next.js App Router, React and TypeScript. Tested with Node 22.17 and npm 10.

## Run locally

    npm ci
    npm run dev

Open http://localhost:3000 and visit /film for the interactive player. Both routes share the same WebP assets. No API keys or additional media processing are required.

## Edit

- app/page.tsx contains the profile, skills, work history and contact details.
- components/projects.ts contains the project text and repository names. Match their order to the screenshots in components/project-screen.tsx. The PNGs are in public/projects. The support conversation and IndustriFix account use demo data. PIKRS shows its FastAPI documentation.
- components/portfolio.tsx handles navigation and the project gallery.
- public/ayush-devani.svg is the header monogram. app/icon.svg is its square favicon.
- components/scroll.ts maps the six section positions to film frames. Adjust the stops when changing section order or timing.
- components/frames.ts manages the canvas and image cache. public/frames contains 0000.webp through 0575.webp.
- app/film contains the standalone player. Replace public/Ayush-Devani.pdf to update the resume.

## Production

    npm run typecheck
    npm run build
    npm start

Deploy with a Next.js host from the folder containing package.json. The source archive includes the runtime assets and omits generated builds, dependencies and legacy previews.

## Optional browser checks

With Python, Playwright and its Chromium browser installed, run the following against the running app.

    python verify_next.py http://localhost:3000
    python check_responsive.py http://localhost:3000
    python check_touch.py http://localhost:3000

## Animation

The scroll controller uses the displayed frame to drive staggered reveals and the chapter indicator. In components/scroll.ts, each cue contains four frame numbers for the entrance, end of entrance, start of exit and end of exit. The stops array maps page positions to film frames. The film viewer and portfolio share components/frames.ts.

The dev and build scripts generate public/sequence from the 576 cleaned WebPs in public/frames. The binary groups contain 24 WebPs each. After changing frames, run npm run build again. Keep public/frames available for the first paint and fallback.
## Interactive case studies

Project titles in components/projects.ts index the studies in components/studies.ts. Keep them in sync. Each study has shared architecture steps and two scenario-specific endings. Examples are illustrative. The diagram runs locally and does not call any project backend. The modal and its styles live in components/case-study.tsx and components/study.module.css.

With Python Playwright and Chrome installed, run python check_studies.py http://localhost:3000 against a running build.

## Skills and experience

Edit the three skill groups in components/toolkit.ts. The optional fourth value in a skill entry selects a zero-based project index from components/projects.ts. Edit the roles in components/roles.ts. The timeline uses native details elements in app/page.tsx. The timeline markers use company initials. The existing film cues control both sections.

Run python check_phase3.py http://localhost:3000 with Python Playwright and Chrome installed against a running build.

## Ask Ayush

The assistant runs in the visitor's browser. No service key or server endpoint is needed. components/answers.ts uses a nearest-neighbor classifier with word and character features plus named entities to retrieve answers from the public portfolio. It does not use a generative language model. The current page keeps the last 20 turns in memory. Clear or reload removes them.

Update components/toolkit.ts, components/roles.ts, components/projects.ts and components/studies.ts when changing the portfolio. Check the résumé summary, education, contact and project-specific examples in components/answers.ts after replacing the PDF. The résumé lists FAISS for AI Customer Support, while the current case study uses Pinecone. The assistant reflects that distinction.

With Python Playwright and Chrome installed, run python check_assistant.py http://localhost:3000 against the running app.

## Phase 5 deployment

Use the extracted Phase 5 source folder as the project root. Use Node 22 with npm and a Next.js host or a Node server. Keep public/frames and public/projects in the deployment. The prebuild script generates public/sequence from all 576 source frames. Do not deploy the legacy index.html or raw video folders.

Set SITE_URL in the build environment to the public HTTPS origin without a path. On Vercel the fallback is https:// followed by VERCEL_PROJECT_PRODUCTION_URL. Set SITE_URL explicitly for a custom domain. Vercel preview builds and local builds without a public domain request no indexing. On other hosts leave SITE_URL unset for previews. Rebuild when the domain changes.

For a public release run the following commands with SITE_URL configured.

    npm ci
    npm run typecheck
    npm run release
    npm start

The release command runs next build and checks the generated canonical URLs, indexability, sitemap, robots rules, social card, profile, projects and PDF. It expects a public domain. For Vercel use the Next.js preset and npm run build for preview builds. Use npm run release in a production-only build job. The Node start command is for self-hosting. Serve at the origin root over HTTPS. Check /robots.txt, /sitemap.xml and /share on the live domain. Submit the sitemap in Search Console after ownership verification.

To test a local production build, run npm run build and npm start, then run python check_phase5.py http://localhost:3000 with Chrome and Python Playwright installed. This exercises all section stops, the gallery, reduced motion, asset caching, the hero without JavaScript and film playback. The initial sequence budget assumes the existing first pack. If replacing footage, recheck that budget. Media paths cache for one hour, so allow for that window after replacing files.
