"use client";

import dynamic from "next/dynamic";

const DynamicComponent = dynamic(() => import("./LargeComponent"), {
  loading: () => (
    <div className="w-full max-w-3xl rounded-lg border border-zinc-200 bg-white p-4 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      Cargando componente...
    </div>
  ),
  ssr: false,
});

export default function DynamicLargeComponent() {
  return <DynamicComponent />;
}
