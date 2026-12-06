# Portfolio – Sinan Öztürk

My personal portfolio as a junior frontend developer.

**Tech:** HTML, CSS, TypeScript, Vite, Supabase
**Concepts:** object-oriented programming (one class per task), JSDoc/TSDoc, accessibility (ARIA, keyboard, reduced motion), responsive design down to 320px, German/English

## Project structure

```
index.html              Main page (German text is in the HTML, so it works without JS)
impressum.html          Legal notice
datenschutz.html        Privacy policy
public/img/             Images
src/main.ts             Entry point
src/classes/            One class per task (Navigation, ProjectGallery, ContactForm, …)
src/data/               Texts, projects, typing words
src/templates/          HTML templates (markup only, no logic)
src/services/           MessageService: saves contact messages in Supabase
src/styles/             One CSS file per section
supabase/schema.sql     Table and security rules for Supabase
```

## Start locally

```bash
npm install
cp .env.example .env    # then add your Supabase URL and key
npm run dev
```

## Set up Supabase (contact form)

1. Create a project on supabase.com (region: Frankfurt).
2. Open **SQL Editor**, paste `supabase/schema.sql` and click **Run**.
3. Copy **Project URL** and **publishable key** from *Project Settings → API* into `.env`.
4. New messages appear in the **Table Editor** under `contact_messages`.

## Build

```bash
npm run build    # result is in the folder dist/
```
