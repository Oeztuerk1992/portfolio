# Portfolio – Sinan Öztürk

My personal portfolio as a junior frontend developer.

**Tech:** HTML, CSS, TypeScript, Vite, Three.js (WebGL), Supabase
**Concepts:** object-oriented programming (one class per task), JSDoc/TSDoc, accessibility (ARIA, keyboard, reduced motion), responsive design down to 320px, German/English

## How the 3D background works

- `src/three/particle-scene.ts` draws about 9,000 glowing particles with Three.js (4,500 on phones).
- `src/three/shape-library.ts` builds one shape per chapter: sphere, helix, galaxy, kanban board (Join), fish (Sharkie), burger (order app) and a lightning tree (contact).
- `src/classes/scroll-director.ts` watches which chapter is in the middle of the screen and tells the scene which shape to form. Every particle then flies a bit closer to its new place on every frame.
- `src/three/shaders.ts` runs on the graphics card and paints each particle as a soft, blinking glow.
- Without WebGL or with "reduce motion" turned on, the page still works: it shows a calm gradient or still shapes.

## Project structure

```
index.html              Main page (German text is in the HTML, so it works without JS)
impressum.html          Legal notice
datenschutz.html        Privacy policy
public/img/             Images
src/main.ts             Entry point
src/classes/            One class per task (Navigation, ProjectGallery, ScrollDirector, CursorHud, ContactForm, …)
src/three/              3D background: particle scene, shapes and shaders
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
