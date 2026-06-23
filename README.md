# portfolio

single-page personal portfolio. next.js (app router) + tailwind v4, static.

## dev

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # vitest
npm run build    # production build
```

content lives in `lib/content.ts` — edit experiences, projects, and links there.

## deploy

import the repo on [vercel](https://vercel.com) (framework auto-detected as next.js), or run `vercel --prod`.
