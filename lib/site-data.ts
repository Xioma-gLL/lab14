export function getBaseUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
}

export const sitePages = [
  {
    path: "/",
    title: "Mi Sitio Optimizado - SEO y Rendimiento en Next.js",
    description:
      "Aprende tecnicas practicas para mejorar el SEO, la velocidad y la visibilidad de tu sitio con Next.js.",
    updatedAt: "2026-06-17",
  },
  {
    path: "/blog",
    title: "Blog de SEO en Next.js - Guias y Buenas Practicas",
    description:
      "Explora articulos sobre meta tags, sitemaps, imagenes optimizadas y rendimiento web en proyectos Next.js.",
    updatedAt: "2026-06-17",
  },
  {
    path: "/contacto",
    title: "Contacto - Asesoria en SEO y Optimizacion Web",
    description:
      "Contacta al equipo para resolver dudas sobre optimizacion SEO, rendimiento web y desarrollo con Next.js.",
    updatedAt: "2026-06-17",
  },
] as const;

export const blogPosts = [
  {
    slug: "meta-tags-dinamicos-nextjs",
    title: "Como configurar meta tags dinamicos en Next.js",
    excerpt:
      "Una guia rapida para mejorar la presentacion de tus paginas en Google y redes sociales.",
    updatedAt: "2026-06-17",
  },
  {
    slug: "sitemap-dinamico-google",
    title: "Sitemap dinamico para Google Search Console",
    excerpt:
      "Aprende como generar un sitemap desde datos del proyecto para facilitar la indexacion.",
    updatedAt: "2026-06-17",
  },
  {
    slug: "imagenes-optimizadas-next-image",
    title: "Imagenes optimizadas con next/image",
    excerpt:
      "Reduce peso, mejora carga inicial y entrega formatos modernos como WebP automaticamente.",
    updatedAt: "2026-06-17",
  },
];

export function getSitemapEntries() {
  const pageEntries = sitePages.map((page) => ({
    url: page.path,
    lastModified: page.updatedAt,
  }));

  const postEntries = blogPosts.map((post) => ({
    url: `/blog/${post.slug}`,
    lastModified: post.updatedAt,
  }));

  return [...pageEntries, ...postEntries];
}
