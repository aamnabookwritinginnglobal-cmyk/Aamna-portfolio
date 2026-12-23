export default function sitemap() {
  const base = process.env.SITE_URL;
  return base
    ? [
        "/",
        "/about",
        "/experience",
        "/web-development",
        "/digital-marketing",
        "/technologies",
        "/work",
        "/services",
      ].map((path) => ({ url: new URL(path, base).href }))
    : [];
}
