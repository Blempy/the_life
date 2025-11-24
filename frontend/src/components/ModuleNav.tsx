import type { JSX } from "react";

import type { ModuleDefinition } from "../modules";

const moduleIcons: Record<string, JSX.Element> = {
  dashboard: (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h7V3H3z" />
      <path d="M14 21h7v-9h-7z" />
      <path d="M3 21h7v-5H3z" />
      <path d="M14 10h7V3h-7z" />
    </svg>
  ),
  planning: (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
    </svg>
  ),
  sport: (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="5" r="2.5" />
      <circle cx="15" cy="5" r="2.5" />
      <path d="M4 20c1.5-3 3.5-6 8-6s6.5 3 8 6" />
    </svg>
  ),
  nutrition: (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v6" />
      <path d="M9 5h6" />
      <path d="M5 9h14" />
      <path d="M7 9l1 12h8l1-12" />
    </svg>
  ),
  finance: (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h18" />
      <path d="M12 3v18" />
      <circle cx="7" cy="7" r="2.3" />
      <circle cx="17" cy="17" r="2.3" />
    </svg>
  ),
  pro: (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M7 8h10" />
      <path d="M7 12h4" />
    </svg>
  ),
  "pro-indep": (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="7" r="3" />
      <path d="M5 21c0-3.5 3-6 7-6s7 2.5 7 6" />
      <path d="M17 11h4" />
      <path d="M19 9v4" />
    </svg>
  ),
  "pro-gr": (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16" />
      <circle cx="8" cy="12" r="2.5" />
      <circle cx="16" cy="12" r="2.5" />
      <path d="M12 5v14" />
    </svg>
  ),
  "pro-dev": (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6h18" />
      <path d="M9 6v12" />
      <path d="M15 6v12" />
      <path d="M4 18h16" />
      <path d="M12 10l2 2-2 2-2-2z" />
    </svg>
  ),
};

export function ModuleNav({ modules }: { modules: ModuleDefinition[] }) {
  return (
    <nav className="sticky top-4 z-20 rounded-full border border-white/10 bg-slate-900/60 px-3 py-2 backdrop-blur shadow-2xl shadow-primary/30 ring-1 ring-white/5">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <a
            href="/"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800/70"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-100">
              ⬤
            </span>
            <span className="hidden sm:inline">Dashboard</span>
          </a>
        </li>
        {modules.map(({ key, title }) => {
          const icon = moduleIcons[key] ?? (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-slate-100">
              {title.slice(0, 2)}
            </div>
          );
          return (
            <li key={key}>
              <a
                href={`#${key}`}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800/70"
              >
                {icon}
                <span className="hidden sm:inline">{title}</span>
              </a>
            </li>
          );
        })}
        <li>
          <a
            href="/pro-dev.html"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-sky-200 transition hover:bg-slate-800/70"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
              Dev
            </span>
            <span className="hidden sm:inline">Pro Dev (page dédiée)</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
