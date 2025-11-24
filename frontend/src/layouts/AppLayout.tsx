import type { PropsWithChildren } from "react";

export function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <header className="text-center space-y-2">
          <p className="uppercase tracking-[0.4em] text-xs text-sky-300">
            The Life v0.1
          </p>
          <h1 className="text-4xl font-semibold">Pilote ta vie en un seul endroit</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Modules activables à la carte pour orchestrer ton planning, ta santé,
            tes finances et ton activité pro.
          </p>
        </header>
        {children}
      </div>
    </div>
  );
}
