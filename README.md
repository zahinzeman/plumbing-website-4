# PlumbFix Website

Next.js 16 (App Router) + TypeScript + Tailwind CSS + Framer Motion website combining the **PlumbFix** navigation, hero, and 24/7 floating call widget with the **MasterCare** lower sections.

## Running the Next.js App

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run the optimized production build:

```bash
npm run build
npm run start
```

## Standalone HTML File

You can also open [`plumbfix.html`](./plumbfix.html) directly in any browser (uses the local assets in `public/images/` and `public/videos/`).

## Editing Content

All brand copy, service cards, team members, testimonials, FAQs, blog articles, image paths, and contact details live in [`src/content/site.ts`](./src/content/site.ts).
