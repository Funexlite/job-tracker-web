# HireFlow (Job Tracker Web)
 
The front end for my [Job Tracker API](https://github.com/Funexlite/job-tracker-api). I use it to track my own job search: every application, where it is in the pipeline, my notes, and how it got there.

Live demo: https://job-tracker-web-blush.vercel.app
 
![HireFlow screenshot](screenshot.png)
 
## What it does
 
- Register, log in and log out
- A dashboard with a pipeline strip (applied, interview, offer, rejected) that doubles as the status filter
- Search by company or role, sort, and paginate, all driven by the URL
- Add, edit and delete applications, with the API's validation errors shown beside each field
- A detail page with notes, the posting link, and a timeline of every status change
- Move an application to a new stage with one click
 
## Built with
 
- Next.js (App Router) and React, in TypeScript
- Tailwind CSS v4, with hand-built components
- My own Express and PostgreSQL API for all data
 
## Run it locally
 
You need Node.js, and the API running (see its README).
 
```bash
git clone https://github.com/Funexlite/job-tracker-web.git
cd job-tracker-web
npm install
```
 
Copy `.env.example` to `.env.local`, set `API_URL` to where the API runs, then:
 
```bash
npm run dev
```
 
The dev server runs on http://localhost:3001, so it doesn't clash with the API on port 3000.
 
## How it works
 
- **The browser never talks to the API.** Pages and Server Actions run on the Next.js server and call Express from there. That means no CORS, and the API address stays private.
- **The login token lives in an httpOnly cookie,** so JavaScript on the page can't read it. A Server Action sets it after login.
- **Two layers of route protection.** `proxy.ts` redirects people with no cookie to the login page. The real check is the API answering 401, which sends an expired session back to login.
- **All API calls go through one file** (`lib/api.ts`), so the token header and error handling exist in one place.
- **Filters live in the URL.** A search, a stage and a page are all query parameters, so links can be bookmarked and the back button works.
- **Server Components fetch data and render it.** Client Components are only used where something is interactive: the forms, the delete dialog and the active nav link.
- **Forms use Server Actions** with `useActionState`, so errors from the API appear next to the right field and the typed values survive a failed submit.
 
## Deployment
 
- **Front end:** Vercel, connected to this repo
- **API:** [job-tracker-api](https://github.com/Funexlite/job-tracker-api), running as a Docker service, with a hosted PostgreSQL database
 
On Vercel, I set `API_URL` to the API's address. To show a "Try the demo" button on the login page, I also set `DEMO_EMAIL` and `DEMO_PASSWORD` to the demo account's details. Both are server-side variables, so the browser never sees them.
 
The free API tier sleeps when idle, so the first request after a quiet period can take 30 seconds or more. The app gives up after 25 seconds with a "server is waking up" message, and a retry then works.
 
GitHub Actions runs the linter and a production build on every push.


## What I learned
 
- I learnt server Components, server Actions and when to use client components
- I also learned cookie-based sessions, and why not to keep tokens in `localStorage`
- Keeping state in the URL
- how to handle loading, error, empty and not-found states
 
## Next
 
- Deploy it with the API
- Follow-up dates and reminders
- Refresh tokens, so sessions last longer
 