import type { PropsWithChildren } from "react";

export function AppLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <header className="text-center">
          <img
            src="/logo-the-life.webp"
            alt="Logo The Life"
            className="mx-auto max-w-xl rounded-3xl shadow-2xl shadow-primary/30 ring-1 ring-white/5"
          />
        </header>
        {children}
      </div>
    </div>
  );
}
