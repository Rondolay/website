/** The address of a page or a public file. GitHub serves the site below the name of the repository, see `base` in astro.config.mjs. */
export const to = (path: string) => import.meta.env.BASE_URL + path;
