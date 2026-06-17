const metrics = [
  { label: "Carga inicial", value: "Rapida" },
  { label: "SEO tecnico", value: "Activo" },
  { label: "Imagenes", value: "Optimizadas" },
];

export default function LargeComponent() {
  return (
    <section className="grid w-full max-w-3xl gap-3 rounded-lg border border-zinc-200 bg-white p-4 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-xl font-semibold tracking-tight">
        Componente cargado con lazy loading
      </h2>
      <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        Este bloque se carga de forma dinamica para reducir el JavaScript
        inicial y mejorar la experiencia de usuario.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div
            className="rounded-md border border-zinc-200 p-3 dark:border-zinc-800"
            key={metric.label}
          >
            <p className="text-xs uppercase text-zinc-500">{metric.label}</p>
            <p className="mt-1 font-medium">{metric.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
