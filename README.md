# Rondolay website

The website of Rondolay, an independent game studio: https://rondolay.github.io/website/

Built with [Astro](https://astro.build). It needs Node 22.23.4 or newer.

    npm install
    npm run dev       # http://localhost:4321/website/
    npm run build     # writes dist/
    npm run preview   # shows dist/

Every push to `main` puts the site online with GitHub Pages (`.github/workflows/deploy.yml`).

## Where things are

- `base` in `astro.config.mjs` must be the name of the repository, because GitHub serves the site there. Rename both together.
- `src/pages/` has one file per page.
- `src/data/posts.ts` holds the news, `src/data/toys.ts` the toys of Blastwick.
- `src/components/Song.astro` is the first screen: the bird sings, and its notes are windows into real matches. Their shapes are in `src/data/song.ts`.
  The film `public/img/song.mp4` changes to another world every three seconds. If a new film changes at other times, update `cuts` in `Song.astro`.
- `src/components/Rules.astro` lets the rules fall off the page. The build stops if the words that stay do not form the sentence of the game.
- `public/share.jpg` is the picture that chats and social networks show with a link.
