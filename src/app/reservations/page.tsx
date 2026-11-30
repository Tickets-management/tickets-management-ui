"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, LogIn, MapPin, Ticket } from "lucide-react";
import { EventCover } from "@/components/EventCover";
import { Alert, Button, ButtonLink, Card, Chip, EmptyState, ErrorState, Loading } from "@/components/ui";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/hooks/useSession";
import { api, errorMessage } from "@/lib/api";
import { formatAriary, formatDate, formatDateTime, formatTime, RESERVATION_STATUS, TICKET_LABEL, today } from "@/lib/format";
import type { MyReservation } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tab = "upcoming" | "past" | "canceled" | "all";

const TABS: { value: Tab; label: string }[] = [
  { value: "upcoming", label: "À venir" },
  { value: "past", label: "Passées" },
  { value: "canceled", label: "Annulées" },
  { value: "all", label: "Toutes" },
];

const loadMine = async () => (await api.get<MyReservation[]>("/reservation/me")).data;

const tabOf = (reservation: MyReservation, day: string): Exclude<Tab, "all"> => {
  if (reservation.status === "Rejected") return "canceled";
  return reservation.eventDate && reservation.eventDate >= day ? "upcoming" : "past";
};

export default function ReservationsPage() {
  const session = useSession();

  if (session === undefined) {
    return <Loading />;
  }
  if (session === null) {
    return (
      <div className="mx-auto max-w-6xl px-4">
        <EmptyState
          icon={<LogIn className="size-7" aria-hidden />}
          title="Connectez-vous pour voir vos réservations"
          action={
            <ButtonLink href="/login?next=%2Freservations" size="sm">
              Se connecter
            </ButtonLink>
          }
        >
          Vos billets réservés apparaissent ici, avec la possibilité de les annuler.
        </EmptyState>
      </div>
    );
  }
  return <MyReservations />;
}

function MyReservations() {
  const { data: reservations, error, loading, reload } = useApi("my-reservations", loadMine);
  const [tab, setTab] = useState<Tab>("upcoming");
  const day = today();

  const counts = { upcoming: 0, past: 0, canceled: 0, all: reservations?.length ?? 0 };
  reservations?.forEach((reservation) => counts[tabOf(reservation, day)]++);
  const visible = (reservations ?? []).filter((reservation) => tab === "all" || tabOf(reservation, day) === tab);
  const upcomingTotal = (reservations ?? [])
    .filter((reservation) => tabOf(reservation, day) === "upcoming")
    .reduce((sum, reservation) => sum + reservation.amount, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold md:text-4xl">Mes réservations</h1>
      {reservations && (
        <p className="mt-2 text-muted">
          {counts.upcoming} réservation{counts.upcoming > 1 ? "s" : ""} à venir
          {counts.upcoming > 0 && <> · {formatAriary(upcomingTotal)}</>}
        </p>
      )}

      <div role="tablist" aria-label="Filtrer les réservations" className="mt-6 grid grid-cols-4 gap-1 rounded-2xl bg-card p-1 shadow-card">
        {TABS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              "rounded-xl px-1 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors sm:px-3 sm:text-sm",
              tab === value ? "bg-brand text-on-brand" : "text-muted hover:text-ink",
            )}
          >
            {label}
            {reservations && <span className="ml-1 opacity-70">{counts[value]}</span>}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading && !reservations && <Loading label="Chargement de vos réservations…" />}
        {error && <ErrorState message={error} onRetry={reload} />}
        {reservations &&
          (visible.length === 0 ? (
            <EmptyState
              icon={<Ticket className="size-7" aria-hidden />}
              title={tab === "upcoming" ? "Aucune réservation à venir" : "Rien à afficher ici"}
              action={
                tab === "upcoming" && (
                  <ButtonLink href="/events" size="sm">
                    Découvrir les événements
                  </ButtonLink>
                )
              }
            >
              {tab === "upcoming" ? "Trouvez un événement et réservez vos billets en quelques clics." : undefined}
            </EmptyState>
          ) : (
            <ul className="space-y-4">
              {visible.map((reservation) => (
                <li key={reservation.reservationId}>
                  <ReservationCard reservation={reservation} day={day} onChange={reload} />
                </li>
              ))}
            </ul>
          ))}
      </div>
    </div>
  );
}

function ReservationCard({
  reservation,
  day,
  onChange,
}: {
  reservation: MyReservation;
  day: string;
  onChange: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [canceling, setCanceling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const status = RESERVATION_STATUS[reservation.status];
  const cancellable =
    (reservation.status === "Pending" || reservation.status === "Validated") &&
    Boolean(reservation.eventDate && reservation.eventDate > day);

  const cancel = async () => {
    setCanceling(true);
    setError(null);
    try {
      await api.put(`/reservation/user/${reservation.reservationId}/cancel`);
      onChange();
    } catch (caught) {
      setError(errorMessage(caught));
      setCanceling(false);
      setConfirming(false);
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden sm:flex-row">
      {reservation.eventId !== null && reservation.eventDate && (
        <EventCover
          eventId={reservation.eventId}
          date={reservation.eventDate}
          title={reservation.eventTitle ?? ""}
          className="h-24 shrink-0 sm:h-auto sm:w-32"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            {reservation.eventId !== null ? (
              <Link href={`/events/detail?id=${reservation.eventId}`} className="text-lg font-bold text-ink hover:text-brand">
                {reservation.eventTitle}
              </Link>
            ) : (
              <span className="text-lg font-bold text-ink">Événement supprimé</span>
            )}
            <p className="text-xs text-muted">
              Réservation n°{reservation.reservationId} · le {formatDateTime(reservation.reservationDate)}
            </p>
          </div>
          <Chip tone={status.tone}>{status.label}</Chip>
        </div>

        <ul className="grid gap-1.5 text-sm text-muted sm:grid-cols-2">
          {reservation.eventDate && (
            <li className="flex items-center gap-2">
              <CalendarDays className="size-4 shrink-0" aria-hidden />
              <span className="first-letter:uppercase">
                {formatDate(reservation.eventDate, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
                {reservation.eventTime && ` · ${formatTime(reservation.eventTime)}`}
              </span>
            </li>
          )}
          {reservation.eventLocation && (
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" aria-hidden />
              <span className="truncate">{reservation.eventLocation}</span>
            </li>
          )}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
          <p className="text-sm">
            {reservation.ticketQuantity} × {reservation.ticketType ? TICKET_LABEL[reservation.ticketType] : "billet"} ·{" "}
            <strong className="text-base text-ink">{formatAriary(reservation.amount)}</strong>
          </p>
          {cancellable &&
            (confirming ? (
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setConfirming(false)} disabled={canceling}>
                  Garder
                </Button>
                <Button variant="danger" size="sm" onClick={cancel} loading={canceling}>
                  Confirmer l’annulation
                </Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
                Annuler
              </Button>
            ))}
        </div>
        {error && <Alert>{error}</Alert>}
      </div>
    </Card>
  );
}
