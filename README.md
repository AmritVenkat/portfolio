# Portfolio

Personal site of Amrit V U. Next.js, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit it

- **Projects:** `data/projects.ts`. Add an object to the array. Order in the file is order on the page. Set `repo` to show a repository link, `featured` for a full-width card, and `drawing` to use a drawing from `components/drawings.tsx`.
- **Blog posts:** `data/posts.ts`. Add each new Medium post at the top.
- **Profile, links and skills:** `data/site.ts`.
- **Resume:** put the PDF at `public/resume.pdf`. The Resume button appears on the next build once it is there.
- **Colours:** the `@theme` block in `app/globals.css`.

## Deploy to Vercel

Push this folder to a GitHub repository, then import it at https://vercel.com/new. No settings or environment variables are needed.
