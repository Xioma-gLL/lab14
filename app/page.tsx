import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DynamicLargeComponent from "@/components/DynamicLargeComponent";
import { sitePages } from "@/lib/site-data";

const homePage = sitePages.find((page) => page.path === "/")!;

export const metadata: Metadata = {
  title: homePage.title,
  description: homePage.description,
  keywords: ["Next.js", "SEO", "optimizacion web"],
  openGraph: {
    title: homePage.title,
    description: homePage.description,
    images: [
      {
        url: "/images/seo-image.png",
        alt: "Vista previa de Mi Sitio Optimizado",
      },
    ],
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <header className="border-b border-zinc-200 bg-white/80 px-6 py-4 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-6">
          <Link className="font-semibold tracking-tight" href="/">
            Mi Sitio Optimizado
          </Link>
          <div className="flex items-center gap-5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Link className="hover:text-zinc-950 dark:hover:text-zinc-50" href="/">
              Inicio
            </Link>
            <Link className="hover:text-zinc-950 dark:hover:text-zinc-50" href="/blog">
              Blog
            </Link>
            <Link
              className="hover:text-zinc-950 dark:hover:text-zinc-50"
              href="/contacto"
            >
              Contacto
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex flex-col items-center justify-center gap-6 px-6 py-16 text-center">
        <div className="flex max-w-2xl flex-col gap-4">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Bienvenido a mi pagina optimizada
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Aprende como mejorar el rendimiento y SEO en Next.js.
          </p>
        </div>
        <Image
          src="/images/seo-image.png"
          width={800}
          height={439}
          alt="Ejemplo de imagen optimizada"
          priority
          className="w-full max-w-3xl rounded-lg shadow-lg"
        />
        <DynamicLargeComponent />
      </main>
    </div>
  );
}
