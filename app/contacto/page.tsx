import type { Metadata } from "next";
import Link from "next/link";
import { sitePages } from "@/lib/site-data";

const contactPage = sitePages.find((page) => page.path === "/contacto")!;

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.description,
  openGraph: {
    title: contactPage.title,
    description: contactPage.description,
    images: [
      {
        url: "/images/seo-image.png",
        alt: "Contacto para optimizacion SEO en Next.js",
      },
    ],
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <section className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Link
          className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 lg:col-span-2"
          href="/"
        >
          Volver al inicio
        </Link>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-semibold tracking-tight">
              Escribenos
            </h1>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Cuentanos que necesitas mejorar en tu sitio web. Podemos ayudarte
              con SEO tecnico, sitemaps, rendimiento, imagenes optimizadas y
              buenas practicas en Next.js.
            </p>
          </div>

          <div className="grid gap-3">
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-sm uppercase text-zinc-500">Correo</p>
              <a
                className="mt-2 block text-lg font-medium hover:underline"
                href="mailto:contacto@mi-sitio.com"
              >
                contacto@mi-sitio.com
              </a>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-sm uppercase text-zinc-500">Horario</p>
              <p className="mt-2 text-lg font-medium">
                Lunes a viernes, 9:00 a.m. - 6:00 p.m.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-sm uppercase text-zinc-500">Tiempo de respuesta</p>
              <p className="mt-2 text-lg font-medium">
                Respondemos en menos de 24 horas.
              </p>
            </div>
          </div>
        </div>

        <form className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="grid gap-5">
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="name">
                Nombre
              </label>
              <input
                className="h-11 rounded-md border border-zinc-200 bg-transparent px-3 outline-none transition-colors focus:border-zinc-500 dark:border-zinc-800"
                id="name"
                name="name"
                placeholder="Tu nombre"
                type="text"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="email">
                Correo electronico
              </label>
              <input
                className="h-11 rounded-md border border-zinc-200 bg-transparent px-3 outline-none transition-colors focus:border-zinc-500 dark:border-zinc-800"
                id="email"
                name="email"
                placeholder="tu-correo@ejemplo.com"
                type="email"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="subject">
                Tema
              </label>
              <select
                className="h-11 rounded-md border border-zinc-200 bg-transparent px-3 outline-none transition-colors focus:border-zinc-500 dark:border-zinc-800"
                id="subject"
                name="subject"
              >
                <option>SEO tecnico</option>
                <option>Sitemap y robots.txt</option>
                <option>Rendimiento web</option>
                <option>Optimizacion de imagenes</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="message">
                Mensaje
              </label>
              <textarea
                className="min-h-32 rounded-md border border-zinc-200 bg-transparent px-3 py-2 outline-none transition-colors focus:border-zinc-500 dark:border-zinc-800"
                id="message"
                name="message"
                placeholder="Cuéntanos brevemente en que podemos ayudarte."
              />
            </div>
            <button
              className="h-11 rounded-md bg-zinc-950 px-4 font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              type="button"
            >
              Enviar mensaje
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
