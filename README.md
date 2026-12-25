# رصد ذكي — Smart Field Triage

رصد ذكي هو مشروع تدريبي أبنيه للتمرّن والاستعداد لهاكاثون — محاولة للتعلّم والتجربة، وليس منتجًا نهائيًا.

فكرة المشروع: استقبال بلاغات ميدانية نصية وفرزها بمساعدة الذكاء الاصطناعي، بحيث يحدد النظام نوع الخطر وأولويته والفريق المسؤول والإجراء الفوري المقترح، بدل قراءة كل بلاغ يدويًا من الصفر.

> **Note:** This is a learning / practice project built in preparation for a hackathon. It is a work in progress, not a finished product.

## What it does

A user submits a field report (free text, with an optional location). The app is being built to send that report to Google's Gemini API, which returns a structured triage:

- **Hazard type** — what kind of incident this is
- **Priority** — how urgent it is
- **Responsible team** — who should handle it
- **Immediate action** — what to do first

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling, Arabic RTL interface
- **Google Gemini API** for report triage (called from a backend API route, never from the browser)
- **Supabase** — planned, for storing reports

## Current status

Built locally so far:

- ✅ Arabic RTL report form — report text plus optional location
- ✅ Confirmation card shown after submitting a report
- 🔜 Next: connect Gemini through a backend API route and display the triage result (hazard type, priority, responsible team, immediate action)
- 🔜 Later: save reports to Supabase

> The application code currently lives on my laptop and has not been pushed yet — this repository starts with documentation and will receive the code as the project progresses.

## Run locally

```bash
npm install
```

Create a `.env.local` file in the project root with your own Gemini API key (free from Google AI Studio):

```bash
GEMINI_API_KEY=your_key_here
```

Then start the dev server:

```bash
npm run dev
```

Open http://localhost:3000

## Pushing the local code to this repo

From inside the local project folder:

```bash
git init
git add .
git commit -m "Initial commit: report form"
git branch -M main
git remote add origin https://github.com/bayanAli22/rasd-thaki.git
git pull origin main --allow-unrelated-histories
git push -u origin main
```

⚠️ **Never commit `.env.local` or your `GEMINI_API_KEY`.** The `.gitignore` in this repo already excludes `.env*.local` — keep it that way. If a key ever gets pushed, revoke it in Google AI Studio and create a new one.
