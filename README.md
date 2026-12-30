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
| Journey, projects and profile links | `src/data/portfolio.ts` |
| Intro and "Away from the desk" | `src/site/Home.tsx` |
| Blog posts | `src/data/blogPosts.ts` |
| Colours, type and spacing | `src/site/site.css` |

The CN Tower at the top right switches between light and dark. The site follows the system setting
until someone clicks it.

## Routes

`/internships`, `/projects` and `/blog` open the home page at that section. `/blog/:slug` is a post, and
old `?post=slug` links redirect to it. `/spotify` is the earlier Spotify-themed portfolio, loaded only
when visited.

## Link previews for posts

`middleware.ts` runs on Vercel and rewrites the meta tags for `/blog/:slug`, so Slack, iMessage and X
show the post's own title without running JavaScript. It reads `blog-meta.json`, which
`vite.config.ts` generates from the posts. `npm run dev` doesn't run it; use `vercel dev`.
