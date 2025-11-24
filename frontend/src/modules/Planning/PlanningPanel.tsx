import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent, JSX } from "react";
import type { AxiosError } from "axios";

import { api } from "../../lib/api";

interface PlanningEvent {
  id: number;
  title: string;
  category: string;
  start: string;
  end: string;
  notes?: string | null;
}

type ViewMode = "tasks" | "calendar" | "kanban";
type CalendarSpan = "day" | "week" | "month";

const badgeClass: Record<string, string> = {
  Pro: "bg-emerald-500/20 text-emerald-300",
  Sport: "bg-fuchsia-500/20 text-fuchsia-300",
};

const sortEvents = (collection: PlanningEvent[]) =>
  [...collection].sort(
    (a, b) =>
      new Date(a.start).getTime() - new Date(b.start).getTime()
  );

const startOfDay = (date: Date) => {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
};

const addDays = (date: Date, amount: number) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + amount);
  return copy;
};

const toDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const CALENDAR_LABEL = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
});

const CALENDAR_MONTH_LABEL = new Intl.DateTimeFormat("fr-FR", {
  month: "long",
  year: "numeric",
});
const RANGE_DAY_LABEL = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
});

const IconTasks = ({ active }: { active?: boolean }) => (
  <svg
    className={`h-4 w-4 ${active ? "text-sky-300" : "text-slate-400"}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 5h12" />
    <path d="M9 12h12" />
    <path d="M9 19h12" />
    <path d="M5 5l1.5 1.5L9 4" />
    <path d="M5 12l1.5 1.5L9 11" />
    <path d="M5 19l1.5 1.5L9 18" />
  </svg>
);

const IconCalendar = ({ active }: { active?: boolean }) => (
  <svg
    className={`h-4 w-4 ${active ? "text-sky-300" : "text-slate-400"}`}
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
);

const IconKanban = ({ active }: { active?: boolean }) => (
  <svg
    className={`h-4 w-4 ${active ? "text-sky-300" : "text-slate-400"}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="5" height="16" rx="1" />
    <rect x="10" y="4" width="5" height="10" rx="1" />
    <rect x="17" y="4" width="4" height="13" rx="1" />
  </svg>
);

const IconSpan = ({
  active,
  columns = 1,
}: {
  active?: boolean;
  columns?: number;
}) => (
  <svg
    className={`h-4 w-4 ${active ? "text-sky-300" : "text-slate-400"}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {Array.from({ length: columns }).map((_, index) => (
      <rect
        key={index}
        x={4 + index * (14 / columns)}
        y="5"
        width={14 / columns - 1}
        height="14"
        rx="1.5"
      />
    ))}
  </svg>
);

const IconEdit = ({ size = 16 }: { size?: number }) => (
  <svg
    className="text-slate-300"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const IconTrash = ({ size = 16 }: { size?: number }) => (
  <svg
    className="text-slate-300"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
        active
          ? "border-sky-400/60 bg-sky-500/10 text-sky-100"
          : "border-slate-800 text-slate-400 hover:border-slate-600"
      }`}
    >
      {label}
    </button>
  );
}

function EventActions({
  event,
  onEdit,
  onDelete,
  size = "md",
}: {
  event: PlanningEvent;
  onEdit: (event: PlanningEvent) => void;
  onDelete: (event: PlanningEvent) => void;
  size?: "sm" | "md";
}) {
  const base =
    size === "sm"
      ? "p-1 rounded-lg border border-slate-800 hover:border-slate-600"
      : "p-1.5 rounded-xl border border-slate-800 hover:border-slate-600";
  const iconSize = size === "sm" ? 14 : 16;
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onEdit(event)}
        className={`${base} bg-slate-900/50`}
        aria-label="Éditer l’événement"
      >
        <IconEdit size={iconSize} />
      </button>
      <button
        type="button"
        onClick={() => onDelete(event)}
        className={`${base} bg-red-500/10 hover:border-red-500/60`}
        aria-label="Supprimer l’événement"
      >
        <IconTrash size={iconSize} />
      </button>
    </div>
  );
}

interface ToggleButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: JSX.Element;
}

function ToggleButton({ label, active, onClick, icon }: ToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition ${
        active
          ? "border-sky-400/60 bg-sky-500/10 text-sky-100"
          : "border-slate-800 text-slate-400 hover:border-slate-600"
      }`}
      aria-pressed={active}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function PlanningPanel() {
  const [events, setEvents] = useState<PlanningEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("tasks");
  const [calendarSpan, setCalendarSpan] = useState<CalendarSpan>("week");
  const [showAllTasks, setShowAllTasks] = useState(false);
  const [editingEvent, setEditingEvent] = useState<PlanningEvent | null>(null);
  const [filterText, setFilterText] = useState("");
  const [filterCategories, setFilterCategories] = useState<string[]>([]);
  const [filterStart, setFilterStart] = useState("");
  const [filterEnd, setFilterEnd] = useState("");

  const formatTime = useMemo(
    () =>
      new Intl.DateTimeFormat("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    []
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    api
      .get<PlanningEvent[]>("/planning/events")
      .then(({ data }) => {
        if (cancelled) return;
        setEvents(sortEvents(data));
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error(err);
        setError("Impossible de récupérer le planning.");
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const availableCategories = useMemo(
    () =>
      Array.from(new Set(events.map((event) => event.category))).sort((a, b) =>
        a.localeCompare(b, "fr")
      ),
    [events]
  );

  const filtersActive = Boolean(
    filterText.trim() || filterCategories.length || filterStart || filterEnd
  );

  const filteredEvents = useMemo(() => {
    const term = filterText.trim().toLowerCase();
    const startBoundary = filterStart
      ? (() => {
          const d = new Date(filterStart);
          d.setHours(0, 0, 0, 0);
          return d;
        })()
      : null;
    const endBoundary = filterEnd
      ? (() => {
          const d = new Date(filterEnd);
          d.setHours(23, 59, 59, 999);
          return d;
        })()
      : null;

    return events.filter((event) => {
      const eventStart = new Date(event.start);
      const notes = (event.notes ?? "").toLowerCase();
      if (
        term &&
        !event.title.toLowerCase().includes(term) &&
        !notes.includes(term)
      ) {
        return false;
      }
      if (filterCategories.length && !filterCategories.includes(event.category)) {
        return false;
      }
      if (startBoundary && eventStart < startBoundary) {
        return false;
      }
      if (endBoundary && eventStart > endBoundary) {
        return false;
      }
      return true;
    });
  }, [events, filterText, filterCategories, filterStart, filterEnd]);

  useEffect(() => {
    setShowAllTasks(false);
  }, [filteredEvents.length]);

  const toggleCategoryFilter = (category: string) => {
    setFilterCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const resetFilters = () => {
    setFilterText("");
    setFilterCategories([]);
    setFilterStart("");
    setFilterEnd("");
  };

  const handleEventCreated = (event: PlanningEvent) => {
    setEvents((prev) => sortEvents([...prev, event]));
    setError(null);
  };

  const handleEventUpdated = (event: PlanningEvent) => {
    setEvents((prev) =>
      sortEvents(
        prev.map((item) => (item.id === event.id ? event : item))
      )
    );
    setEditingEvent(null);
    setError(null);
  };

  const handleEditRequest = (event: PlanningEvent) => {
    setEditingEvent(event);
    setFormOpen(true);
  };

  const handleDeleteRequest = async (event: PlanningEvent) => {
    const confirmed = window.confirm(
      `Supprimer l’événement "${event.title}" ?`
    );
    if (!confirmed) {
      return;
    }
    try {
      await api.delete(`/planning/events/${event.id}`);
      setEvents((prev) => prev.filter((item) => item.id !== event.id));
    } catch (err) {
      console.error(err);
      window.alert("Impossible de supprimer cet événement.");
    }
  };

  let tasksContent: JSX.Element;

  if (loading) {
    tasksContent = (
      <p className="text-sm text-slate-400 animate-pulse">
        Chargement du planning...
      </p>
    );
  } else if (error) {
    tasksContent = <p className="text-sm text-rose-300">{error}</p>;
  } else if (events.length === 0) {
    tasksContent = (
      <p className="text-sm text-slate-400">
        Aucun événement enregistré pour l’instant.
      </p>
    );
  } else if (filteredEvents.length === 0) {
    tasksContent = (
      <p className="text-sm text-slate-400">
        Aucun événement ne correspond aux filtres appliqués.
      </p>
    );
  } else {
    const displayed = showAllTasks
      ? filteredEvents
      : filteredEvents.slice(0, 1);
    const remaining = filteredEvents.length - displayed.length;
    tasksContent = (
      <div className="space-y-3">
        {displayed.map((event) => {
          const badge =
            badgeClass[event.category] ?? "bg-slate-800/50 text-slate-200";
          return (
            <article
              key={event.id}
              className="flex items-center justify-between rounded-2xl border border-slate-800 px-4 py-3"
            >
              <div>
                <p className="text-sm text-slate-400">
                  {formatTime.format(new Date(event.start))} –{" "}
                  {formatTime.format(new Date(event.end))}
                </p>
                <p className="text-lg font-medium">{event.title}</p>
                {event.notes && (
                  <p className="text-xs text-slate-500">{event.notes}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-3 py-1 rounded-full ${badge}`}>
                  {event.category}
                </span>
                <EventActions
                  event={event}
                  onEdit={handleEditRequest}
                  onDelete={handleDeleteRequest}
                  size="sm"
                />
              </div>
            </article>
          );
        })}
        {filteredEvents.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAllTasks((prev) => !prev)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-700"
          >
            <span>
              {showAllTasks
                ? "Réduire la liste"
                : `Voir ${remaining} événement${remaining > 1 ? "s" : ""} en plus`}
            </span>
            <svg
              className={`h-4 w-4 transition-transform ${
                showAllTasks ? "rotate-180" : "rotate-0"
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        )}
      </div>
    );
  }

  let content: JSX.Element;

  if (viewMode === "tasks") {
    content = tasksContent;
  } else if (viewMode === "calendar") {
    content = (
      <CalendarBoard
        events={filteredEvents}
        span={calendarSpan}
        loading={loading}
        error={error}
        timeFormatter={formatTime}
        onEdit={handleEditRequest}
        onDelete={handleDeleteRequest}
      />
    );
  } else {
    content = (
      <KanbanBoard
        events={filteredEvents}
        loading={loading}
        error={error}
        timeFormatter={formatTime}
        onEdit={handleEditRequest}
        onDelete={handleDeleteRequest}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <ToggleButton
            label="Vue tâches"
            active={viewMode === "tasks"}
            onClick={() => setViewMode("tasks")}
            icon={<IconTasks active={viewMode === "tasks"} />}
          />
          <ToggleButton
            label="Vue calendrier"
            active={viewMode === "calendar"}
            onClick={() => setViewMode("calendar")}
            icon={<IconCalendar active={viewMode === "calendar"} />}
          />
          <ToggleButton
            label="Vue Kanban"
            active={viewMode === "kanban"}
            onClick={() => setViewMode("kanban")}
            icon={<IconKanban active={viewMode === "kanban"} />}
          />
        </div>
        {viewMode === "calendar" && (
          <div className="flex flex-wrap gap-2">
            <ToggleButton
              label="Jour"
              active={calendarSpan === "day"}
              onClick={() => setCalendarSpan("day")}
              icon={<IconSpan columns={1} active={calendarSpan === "day"} />}
            />
            <ToggleButton
              label="Semaine"
              active={calendarSpan === "week"}
              onClick={() => setCalendarSpan("week")}
              icon={<IconSpan columns={2} active={calendarSpan === "week"} />}
            />
            <ToggleButton
              label="Mois"
              active={calendarSpan === "month"}
              onClick={() => setCalendarSpan("month")}
              icon={<IconSpan columns={4} active={calendarSpan === "month"} />}
            />
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-4">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Recherche
            </label>
            <input
              type="text"
              value={filterText}
              onChange={(event) => setFilterText(event.target.value)}
              placeholder="Titre, notes..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Catégories
            </label>
            {availableCategories.length ? (
              <div className="flex flex-wrap gap-2">
                {availableCategories.map((category) => (
                  <FilterChip
                    key={category}
                    label={category}
                    active={filterCategories.includes(category)}
                    onClick={() => toggleCategoryFilter(category)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Ajoute un événement pour générer des catégories.
              </p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-slate-400">
              Période
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={filterStart}
                onChange={(event) => setFilterStart(event.target.value)}
                className="rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
              />
              <input
                type="date"
                value={filterEnd}
                onChange={(event) => setFilterEnd(event.target.value)}
                className="rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            {filteredEvents.length} événement
            {filteredEvents.length > 1 ? "s" : ""} affiché
            {filteredEvents.length > 1 ? "s" : ""}.
          </span>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!filtersActive}
            className="self-start rounded-full border border-slate-800 px-3 py-1 font-semibold text-slate-100 transition hover:border-slate-600 disabled:opacity-30 disabled:hover:border-slate-800"
          >
            Réinitialiser les filtres
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
        <button
          type="button"
          onClick={() => setFormOpen((state) => !state)}
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-100"
          aria-expanded={formOpen}
        >
          <span>Planifier un nouvel événement</span>
          <svg
            className={`h-4 w-4 transition-transform duration-300 ${
              formOpen ? "rotate-180" : "rotate-0"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            formOpen
              ? "max-h-[900px] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="pt-4">
            <PlanningEventForm
              onCreated={handleEventCreated}
              onUpdated={handleEventUpdated}
              editingEvent={editingEvent}
              onCancelEdit={() => setEditingEvent(null)}
              onSubmitSuccess={() => {
                setFormOpen(false);
                setEditingEvent(null);
              }}
            />
          </div>
        </div>
      </div>

      {content}
    </div>
  );
}

const CATEGORIES = ["Pro", "Sport", "Nutrition", "Repos", "Perso"];

const toLocalInputValue = (date: Date) => {
  const tzOffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - tzOffset).toISOString().slice(0, 16);
};

interface PlanningEventFormProps {
  onCreated: (event: PlanningEvent) => void;
  onUpdated: (event: PlanningEvent) => void;
  editingEvent?: PlanningEvent | null;
  onSubmitSuccess?: () => void;
  onCancelEdit?: () => void;
}

function PlanningEventForm({
  onCreated,
  onUpdated,
  editingEvent,
  onSubmitSuccess,
  onCancelEdit,
}: PlanningEventFormProps) {
  const defaultForm = () => {
    const now = new Date();
    return {
      title: "",
      category: "Pro",
      start: toLocalInputValue(now),
      end: toLocalInputValue(new Date(now.getTime() + 60 * 60 * 1000)),
      notes: "",
    };
  };

  const eventToForm = (event: PlanningEvent) => ({
    title: event.title,
    category: event.category,
    start: toLocalInputValue(new Date(event.start)),
    end: toLocalInputValue(new Date(event.end)),
    notes: event.notes ?? "",
  });

  const [form, setForm] = useState(() =>
    editingEvent ? eventToForm(editingEvent) : defaultForm()
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (editingEvent) {
      setForm(eventToForm(editingEvent));
    } else {
      setForm(defaultForm());
    }
  }, [editingEvent]);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (new Date(form.end) <= new Date(form.start)) {
      setFeedback({
        type: "error",
        message: "L'heure de fin doit être postérieure à l'heure de début.",
      });
      return;
    }

    setSubmitting(true);
    const payload = {
      title: form.title.trim(),
      category: form.category,
      start: new Date(form.start).toISOString(),
      end: new Date(form.end).toISOString(),
      notes: form.notes.trim() || undefined,
    };

    const isEditing = Boolean(editingEvent);

    try {
      let data: PlanningEvent;
      if (isEditing && editingEvent) {
        ({ data } = await api.patch<PlanningEvent>(
          `/planning/events/${editingEvent.id}`,
          payload
        ));
        onUpdated(data);
      } else {
        ({ data } = await api.post<PlanningEvent>(
          "/planning/events",
          payload
        ));
        onCreated(data);
      }

      setForm(isEditing ? eventToForm(data) : defaultForm());
      setFeedback({
        type: "success",
        message: isEditing
          ? "Événement mis à jour."
          : "Événement ajouté au planning.",
      });
      onSubmitSuccess?.();
    } catch (err) {
      const error = err as AxiosError<{ detail?: string }>;
      setFeedback({
        type: "error",
        message:
          error.response?.data?.detail ??
          "Impossible d'enregistrer l'événement.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-4"
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs uppercase tracking-widest text-slate-400">
            Titre
          </label>
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Deep work, coaching, séance sport..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm focus:border-sky-400 focus:outline-none"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs uppercase tracking-widest text-slate-400">
            Catégorie
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm focus:border-sky-400 focus:outline-none"
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs uppercase tracking-widest text-slate-400">
            Début
          </label>
          <input
            type="datetime-local"
            name="start"
            value={form.start}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm focus:border-sky-400 focus:outline-none"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs uppercase tracking-widest text-slate-400">
            Fin
          </label>
          <input
            type="datetime-local"
            name="end"
            value={form.end}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm focus:border-sky-400 focus:outline-none"
          />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-xs uppercase tracking-widest text-slate-400">
          Notes
        </label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={2}
          placeholder="Objectif, contexte, lieu..."
          className="w-full rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-sm focus:border-sky-400 focus:outline-none resize-none"
        />
      </div>
      {feedback && (
        <p
          className={`text-sm ${
            feedback.type === "success" ? "text-emerald-300" : "text-rose-300"
          }`}
        >
          {feedback.message}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-2">
        {editingEvent && (
          <button
            type="button"
            onClick={() => onCancelEdit?.()}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-500"
          >
            Annuler l’édition
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-sky-500/90 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting
            ? "Enregistrement..."
            : editingEvent
            ? "Mettre à jour"
            : "Ajouter au planning"}
        </button>
      </div>
    </form>
  );
}

interface CalendarBoardProps {
  events: PlanningEvent[];
  span: CalendarSpan;
  loading: boolean;
  error: string | null;
  timeFormatter: Intl.DateTimeFormat;
  onEdit: (event: PlanningEvent) => void;
  onDelete: (event: PlanningEvent) => void;
}

function CalendarBoard({
  events,
  span,
  loading,
  error,
  timeFormatter,
  onEdit,
  onDelete,
}: CalendarBoardProps) {
  if (loading) {
    return (
      <p className="text-sm text-slate-400 animate-pulse">
        Chargement du calendrier...
      </p>
    );
  }

  if (error) {
    return <p className="text-sm text-rose-300">{error}</p>;
  }

  const groups = events.reduce<Record<string, PlanningEvent[]>>((acc, event) => {
    const key = toDateKey(new Date(event.start));
    acc[key] = acc[key] ? [...acc[key], event] : [event];
    return acc;
  }, {});

  const { dates, title, subtitle } = buildCalendarRange(span);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
        <span>{title}</span>
        {subtitle && <span>{subtitle}</span>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {dates.map((date) => {
          const key = toDateKey(date);
          const dayEvents = groups[key] ?? [];
          const isToday = toDateKey(new Date()) === key;
          return (
            <div
              key={key}
              className={`rounded-2xl border px-4 py-3 ${
                isToday
                  ? "border-sky-500/70 bg-sky-500/10"
                  : "border-slate-800 bg-slate-950/40"
              }`}
            >
              <div className="flex items-center justify-between text-sm font-semibold text-slate-200">
                <span>{CALENDAR_LABEL.format(date)}</span>
                {isToday && (
                  <span className="text-xs text-sky-300">Aujourd’hui</span>
                )}
              </div>
              <div className="mt-2 space-y-2">
                {dayEvents.length === 0 ? (
                  <p className="text-xs text-slate-500">Rien de planifié.</p>
                ) : (
                  dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className="rounded-xl border border-slate-800/60 bg-slate-900/60 px-3 py-2"
                    >
                      <p className="text-xs text-slate-400">
                        {timeFormatter.format(new Date(event.start))}
                      </p>
                      <p className="text-sm font-medium text-slate-100">
                        {event.title}
                      </p>
                      <div className="mt-1 flex justify-end">
                        <EventActions
                          event={event}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          size="sm"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface KanbanBoardProps {
  events: PlanningEvent[];
  loading: boolean;
  error: string | null;
  timeFormatter: Intl.DateTimeFormat;
  onEdit: (event: PlanningEvent) => void;
  onDelete: (event: PlanningEvent) => void;
}

function KanbanBoard({
  events,
  loading,
  error,
  timeFormatter,
  onEdit,
  onDelete,
}: KanbanBoardProps) {
  if (loading) {
    return (
      <p className="text-sm text-slate-400 animate-pulse">
        Chargement du kanban...
      </p>
    );
  }

  if (error) {
    return <p className="text-sm text-rose-300">{error}</p>;
  }

  if (events.length === 0) {
    return (
      <p className="text-sm text-slate-400">
        Aucun événement à afficher pour le moment.
      </p>
    );
  }

  const columns = Array.from(
    events.reduce<Map<string, PlanningEvent[]>>((acc, event) => {
      const key = event.category || "Général";
      const next = acc.get(key) ?? [];
      next.push(event);
      acc.set(key, next);
      return acc;
    }, new Map())
  ).sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {columns.map(([category, items]) => (
        <div
          key={category}
          className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4"
        >
          <div className="flex items-center justify-between text-sm font-semibold text-slate-100">
            <span>{category}</span>
            <span className="text-xs text-slate-500">{items.length}</span>
          </div>
          <div className="mt-3 space-y-3">
            {items.map((event) => (
              <div
                key={event.id}
                className="rounded-xl border border-slate-800/70 bg-slate-900/70 p-3"
              >
                <p className="text-xs text-slate-400">
                  {timeFormatter.format(new Date(event.start))}
                </p>
                <p className="text-sm font-semibold text-slate-100">
                  {event.title}
                </p>
                {event.notes && (
                  <p className="text-xs text-slate-500 mt-1">{event.notes}</p>
                )}
                <div className="mt-2 flex justify-end">
                  <EventActions
                    event={event}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function buildCalendarRange(
  span: CalendarSpan
): { title: string; subtitle?: string; dates: Date[] } {
  const today = startOfDay(new Date());

  if (span === "day") {
    return {
      title: `Aujourd’hui · ${CALENDAR_LABEL.format(today)}`,
      subtitle: CALENDAR_MONTH_LABEL.format(today),
      dates: [today],
    };
  }

  if (span === "week") {
    const dayOfWeek = (today.getDay() + 6) % 7; // Monday = 0
    const weekStart = addDays(today, -dayOfWeek);
    const weekDates = Array.from({ length: 7 }, (_, index) =>
      addDays(weekStart, index)
    );
    return {
      title: `Semaine du ${RANGE_DAY_LABEL.format(
        weekDates[0]
      )} au ${RANGE_DAY_LABEL.format(weekDates[weekDates.length - 1])}`,
      subtitle: CALENDAR_MONTH_LABEL.format(today),
      dates: weekDates,
    };
  }

  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const totalDays = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();
  const monthDates = Array.from({ length: totalDays }, (_, index) =>
    addDays(monthStart, index)
  );

  return {
    title: CALENDAR_MONTH_LABEL.format(monthStart),
    subtitle: undefined,
    dates: monthDates,
  };
}
