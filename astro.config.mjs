import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://rondolay.github.io',
  base: '/website', // the name of the repository. With a domain of its own, or in a repository called rondolay.github.io, remove this line
  trailingSlash: 'always',
  // The CSS minifier writes animation-timeline into the animation shorthand. No browser accepts that, and all scroll effects stop.
  vite: { build: { cssMinify: false } },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Albert Sans',
      cssVariable: '--font-sans',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Lilita One',
      cssVariable: '--font-game',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial Black', 'sans-serif'],
    },
  ],
});
