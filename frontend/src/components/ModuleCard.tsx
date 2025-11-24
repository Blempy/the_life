import type { ReactNode } from "react";

interface ModuleCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function ModuleCard({ title, description, icon, children }: ModuleCardProps) {
  return (
    <section className="bg-slate-900/70 border border-slate-800/70 rounded-3xl p-6 space-y-4 shadow-xl shadow-slate-950/40 backdrop-blur">
      <div className="flex items-center gap-3">
        {icon && <div className="text-sky-400 text-xl">{icon}</div>}
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
      <div>{children}</div>
    </section>
  );
}
