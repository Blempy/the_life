import type { ReactNode } from "react";

interface ModuleCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  children: ReactNode;
}

export function ModuleCard({ title, description, icon, children }: ModuleCardProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-br from-primary/50 via-secondary/40 to-accent/40">
      <div className="absolute inset-0 blur-3xl opacity-40" aria-hidden />
      <div className="relative z-10 rounded-[22px] bg-slate-950/70 px-6 py-6 shadow-2xl shadow-primary/20 ring-1 ring-white/5 backdrop-blur">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              {icon}
            </div>
          )}
          <div>
            <h2 className="text-xl font-semibold text-slate-50">{title}</h2>
            <p className="text-sm text-slate-400">{description}</p>
          </div>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </section>
  );
}
