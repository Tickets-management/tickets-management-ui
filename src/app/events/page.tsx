"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { CalendarX, Search } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { Button, EmptyState, ErrorState, Loading } from "@/components/ui";
import { useApi } from "@/hooks/useApi";
import { loadCatalog } from "@/lib/catalog";
import { cityOf, normalize, today } from "@/lib/format";
import { cn } from "@/lib/utils";

type Period = "upcoming" | "past" | "all";
type SortKey = "date" | "price";

const PERIODS: { value: Period; label: string }[] = [
  { value: "upcoming", label: "À venir" },
  { value: "past", label: "Passés" },
  { value: "all", label: "Tous" },
];

const selectClass =
  "h-11 rounded-2xl border bg-card px-3 text-sm font-medium text-ink focus:border-brand focus:outline-none";

export default function EventsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <EventsCatalog />
    </Suspense>
  );
}

function EventsCatalog() {
  const { data: events, error, loading, reload } = useApi("catalog", loadCatalog);
  const [query, setQuery] = useState(useSearchParams().get("q") ?? "");
  const [city, setCity] = useState("");
  const [period, setPeriod] = useState<Period>("upcoming");
  const [sort, setSort] = useState<SortKey>("date");

  const day = today();
  const cities = [...new Set((events ?? []).map((event) => cityOf(event.location)))].sort((a, b) =>
    a.localeCompare(b, "fr"),
  );
  const words = normalize(query).split(/\s+/).filter(Boolean);

  const visible = (events ?? [])
    .filter((event) => {
      const text = normalize(`${event.title} ${event.location} ${event.description ?? ""}`);
      return (
        words.every((word) => text.includes(word)) &&
        (!city || cityOf(event.location) === city) &&
        (period === "all" || (period === "upcoming" ? event.date >= day : event.date < day))
      );
    })
    .sort((a, b) => {
      if (sort === "price") {
        return (a.minPrice ?? Infinity) - (b.minPrice ?? Infinity);
      }
      // les événements passés : du plus récent au plus ancien
      const byDate = a.date.localeCompare(b.date) || a.time.localeCompare(b.time);
      return period === "past" ? -byDate : byDate;
    });

  const filtered = Boolean(query || city || period !== "upcoming");
  const reset = () => {
    setQuery("");
    setCity("");
    setPeriod("upcoming");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold md:text-4xl">Événements</h1>
      <p className="mt-2 text-muted">Trouvez votre prochaine sortie et réservez vos billets en ligne.</p>

      <div className="mt-8 flex flex-col gap-3 rounded-3xl bg-card p-4 shadow-card lg:flex-row lg:items-center">
        <div className="flex h-11 flex-1 items-center gap-2 rounded-2xl border px-3 focus-within:border-brand">
          <Search className="size-4 shrink-0 text-muted" aria-hidden />
          <label htmlFor="events-search" className="sr-only">
            Rechercher
          </label>
          <input
            id="events-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Titre, lieu, description…"
            className="h-full w-full min-w-0 bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="events-city">
            Ville
          </label>
          <select id="events-city" value={city} onChange={(event) => setCity(event.target.value)} className={selectClass}>
            <option value="">Toutes les villes</option>
            {cities.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>

          <label className="sr-only" htmlFor="events-sort">
            Trier par
          </label>
          <select
            id="events-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className={selectClass}
          >
            <option value="date">Trier par date</option>
            <option value="price">Prix croissant</option>
          </select>

          <div role="group" aria-label="Période" className="flex rounded-2xl bg-raised p-1">
            {PERIODS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={period === value}
                onClick={() => setPeriod(value)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-sm font-semibold transition-colors",
                  period === value ? "bg-card text-brand shadow-sm" : "text-muted hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        {loading && !events && <Loading label="Chargement des événements…" />}
        {error && <ErrorState message={error} onRetry={reload} />}
        {events && (
          <>
            <p className="mb-4 text-sm text-muted" aria-live="polite">
              {visible.length} événement{visible.length > 1 ? "s" : ""}
            </p>
            {visible.length === 0 ? (
              <EmptyState
                icon={<CalendarX className="size-7" aria-hidden />}
                title="Aucun événement ne correspond"
                action={
                  filtered && (
                    <Button variant="secondary" size="sm" onClick={reset}>
                      Effacer les filtres
                    </Button>
                  )
                }
              >
                Essayez un autre mot-clé, une autre ville ou une autre période.
              </EmptyState>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((event) => (
                  <EventCard key={event.eventId} event={event} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
