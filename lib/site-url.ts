/** Where this build will be served: SITE_URL if set (see vercel.json), else `url` in content/site.yaml. */
export const siteUrl = (configured: string) =>
  new URL((process.env.SITE_URL ?? configured).replace(/\/*$/, "/"));
