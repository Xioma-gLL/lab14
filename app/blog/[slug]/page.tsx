import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/site-data";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: `${post.title} | Blog SEO Next.js`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: "/images/seo-image.png",
          alt: post.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <article className="mx-auto flex max-w-3xl flex-col gap-6">
        <Link
          className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          href="/blog"
        >
          Volver al blog
        </Link>
        <p className="text-sm text-zinc-500">Actualizado: {post.updatedAt}</p>
        <h1 className="text-4xl font-semibold tracking-tight">
          {post.title}
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>
        <div className="rounded-lg border border-zinc-200 bg-white p-5 leading-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p>
            Este contenido representa una entrada dinamica obtenida desde la
            fuente de datos local del proyecto. En una aplicacion real, estos
            datos podrian venir de una base de datos o un CMS como Sanity,
            Strapi, Contentful o WordPress.
          </p>
        </div>
      </article>
    </main>
  );
}
