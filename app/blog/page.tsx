import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, sitePages } from "@/lib/site-data";

const blogPage = sitePages.find((page) => page.path === "/blog")!;

export const metadata: Metadata = {
  title: blogPage.title,
  description: blogPage.description,
  openGraph: {
    title: blogPage.title,
    description: blogPage.description,
    images: [
      {
        url: "/images/seo-image.png",
        alt: "Articulos sobre SEO y rendimiento en Next.js",
      },
    ],
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <section className="mx-auto flex max-w-4xl flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Link
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            href="/"
          >
            Volver al inicio
          </Link>
          <h1 className="text-4xl font-semibold tracking-tight">
            Blog de SEO en Next.js
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Guias practicas para mejorar la indexacion, la velocidad y la
            presencia social de tus paginas.
          </p>
        </div>

        <div className="grid gap-4">
          {blogPosts.map((post) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
              key={post.slug}
            >
              <p className="text-sm text-zinc-500">{post.updatedAt}</p>
              <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
              <p className="mt-2 leading-7 text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
