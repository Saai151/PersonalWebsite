# saaiarora.com

Saai Arora's personal site. React, TypeScript and Vite, deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then builds to dist/
```

## Updating it

| To change | Edit |
| --- | --- |
| Jobs, projects, links, quoted posts | `src/data/portfolio.ts` |
| The yearly numbers, including how many windows are lit | `YEAR` in `src/data/portfolio.ts` |
| Blog posts | `src/data/blogPosts.ts` |
| CN Tower lights (each one also sets the site's accent) | `src/site/lights.ts` |
| Styles | `src/site/site.css` |

## The skyline

`src/site/skyline.ts` lays out Toronto for the current screen size and lights exactly
`YEAR.pullRequestsMerged` windows, skipping any that a nearer building, the dome or the tower
would hide. The count in the caption is the count in the picture.

`public/og.png`, the link preview image, is a 1200x630 screenshot of it. Retake it if the name,
intro or skyline changes.

## Routes

`/work`, `/projects` and `/blog` are the home page scrolled to that section. `/blog/:slug` is a post.
`/internships` and `?post=slug` still work and redirect. `/spotify` is the earlier Spotify-themed
portfolio, loaded only when visited.

## Link previews for posts

`middleware.ts` runs on Vercel and rewrites the meta tags for `/blog/:slug`, so Slack, iMessage and X
show the post's own title without running JavaScript. It reads `blog-meta.json`, which
`vite.config.ts` generates from the posts. `npm run dev` doesn't run it; use `vercel dev`.
