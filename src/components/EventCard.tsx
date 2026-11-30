import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { EventCover } from "./EventCover";
import { Chip } from "./ui";
import type { CatalogEvent } from "@/lib/catalog";
import { cityOf, formatAriary, formatDate, formatTime, today } from "@/lib/format";

export function EventCard({ event }: { event: CatalogEvent }) {
  const past = event.date < today();
  const soldOut = !past && event.tickets.length > 0 && event.remaining === 0;

  return (
    <Link
      href={`/events/detail?id=${event.eventId}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-card transition hover:-translate-y-1 hover:shadow-lg"
    >
      <EventCover eventId={event.eventId} date={event.date} title={event.title} className="h-40" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          <Chip tone="brand">{cityOf(event.location)}</Chip>
          {past && <Chip>Terminé</Chip>}
          {soldOut && <Chip tone="danger">Complet</Chip>}
        </div>
        <h3 className="text-lg leading-snug font-bold group-hover:text-brand">{event.title}</h3>
        <ul className="space-y-1.5 text-sm text-muted">
          <li className="flex items-center gap-2">
            <Clock className="size-4 shrink-0" aria-hidden />
            {formatDate(event.date, { weekday: "short", day: "numeric", month: "long", year: "numeric" })} ·{" "}
            {formatTime(event.time)}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" aria-hidden />
            <span className="truncate">{event.location}</span>
          </li>
        </ul>
        <div className="mt-auto flex items-end justify-between border-t pt-4">
          {event.minPrice === null ? (
            <span className="text-sm text-muted">Billetterie bientôt ouverte</span>
          ) : (
            <span className="text-sm text-muted">
              À partir de <strong className="block text-lg text-ink">{formatAriary(event.minPrice)}</strong>
            </span>
          )}
          <span className="text-sm font-semibold text-brand">Voir →</span>
        </div>
      </div>
    </Link>
  );
}
