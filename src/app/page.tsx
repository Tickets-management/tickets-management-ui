"use client";

import { CalendarCheck, MapPin, Search, Ticket, UserPlus } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { ButtonLink, Card, ErrorState, Loading } from "@/components/ui";
import { useApi } from "@/hooks/useApi";
import { loadCatalog } from "@/lib/catalog";
import { cityOf, today } from "@/lib/format";

const STEPS = [
  { icon: Search, title: "Trouvez", text: "Parcourez les concerts, conférences et festivals, filtrez par ville ou par date." },
  { icon: UserPlus, title: "Connectez-vous", text: "Un compte gratuit suffit : il garde toutes vos réservations au même endroit." },
  { icon: Ticket, title: "Réservez", text: "Choisissez vos billets et leur nombre, vous pouvez annuler jusqu’à la veille." },
];

export default function HomePage() {
  const { data: events, error, loading, reload } = useApi("catalog", loadCatalog);
  const upcoming = (events ?? []).filter((event) => event.date >= today());
  const cities = new Set(upcoming.map((event) => cityOf(event.location)));

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 -top-40 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-brand-soft),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 text-center md:pt-24">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-sm font-semibold text-brand shadow-card">
            <CalendarCheck className="size-4" aria-hidden /> Billetterie en ligne
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
            Vos prochaines sorties, <span className="text-brand">réservées en deux clics</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg">
            Concerts, conférences, festivals : découvrez les événements près de chez vous et réservez vos billets en
            ariary, sans file d’attente.
          </p>

          <form action="/events/" className="mx-auto mt-8 flex max-w-xl gap-2 rounded-3xl bg-card p-2 shadow-card">
            <label htmlFor="home-search" className="sr-only">
              Rechercher un événement
            </label>
            <div className="flex min-w-0 flex-1 items-center gap-2 pl-3">
              <Search className="size-5 shrink-0 text-muted" aria-hidden />
              <input
                id="home-search"
                name="q"
                placeholder="Un événement, une ville…"
                className="h-11 w-full min-w-0 bg-transparent text-ink placeholder:text-muted focus:outline-none"
              />
            </div>
            <button type="submit" className="rounded-2xl bg-brand px-5 font-semibold text-on-brand hover:bg-brand-strong">
              Rechercher
            </button>
          </form>

          {events && (
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
              <span>
                <strong className="text-ink">{upcoming.length}</strong> événement{upcoming.length > 1 ? "s" : ""} à
                venir
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="size-4" aria-hidden />
                <strong className="text-ink">{cities.size}</strong> ville{cities.size > 1 ? "s" : ""}
              </span>
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="upcoming-title">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 id="upcoming-title" className="text-2xl font-bold md:text-3xl">
              Prochains événements
            </h2>
            <p className="mt-1 text-muted">Les dates les plus proches, à ne pas manquer.</p>
          </div>
          <ButtonLink href="/events" variant="secondary" size="sm" className="hidden sm:inline-flex">
            Tout voir
          </ButtonLink>
        </div>

        {loading && !events && <Loading label="Chargement des événements…" />}
        {error && <ErrorState message={error} onRetry={reload} />}
        {events && upcoming.length === 0 && (
          <Card className="p-10 text-center text-muted">Aucun événement à venir pour le moment. Revenez bientôt !</Card>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.slice(0, 3).map((event) => (
            <EventCard key={event.eventId} event={event} />
          ))}
        </div>
        <ButtonLink href="/events" variant="secondary" className="mt-6 w-full sm:hidden">
          Voir tous les événements
        </ButtonLink>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="steps-title">
        <h2 id="steps-title" className="mb-6 text-2xl font-bold md:text-3xl">
          Comment ça marche ?
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Card className="h-full p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="text-sm font-bold text-muted">Étape {index + 1}</span>
                </div>
                <h3 className="mb-1 text-lg font-bold">{title}</h3>
                <p className="text-sm">{text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
