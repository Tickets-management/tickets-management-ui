"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowLeft, CalendarDays, CalendarX, CheckCircle2, Clock, MapPin, Minus, Plus, UserRound } from "lucide-react";
import { EventCover } from "@/components/EventCover";
import { Alert, Button, ButtonLink, Card, Chip, EmptyState, ErrorState, Loading } from "@/components/ui";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/hooks/useSession";
import { api, errorMessage } from "@/lib/api";
import { loadEvent } from "@/lib/catalog";
import { formatAriary, formatDate, formatTime, TICKET_LABEL, today } from "@/lib/format";
import type { Me, Ticket } from "@/lib/types";

/** Export statique : l'identifiant passe dans l'URL (/events/detail?id=12) plutôt que dans le chemin. */
export default function EventDetailPage() {
  return (
    <Suspense fallback={<Loading />}>
      <EventDetail />
    </Suspense>
  );
}

function EventDetail() {
  const id = useSearchParams().get("id");
  const { data: event, error, loading, reload } = useApi(id ? `event:${id}` : null, () => loadEvent(id ?? ""));

  if (!id) {
    return <NotFound />;
  }
  if (loading && !event) {
    return <Loading label="Chargement de l’événement…" />;
  }
  if (error) {
    return error === "Élément introuvable." ? <NotFound /> : <ErrorState message={error} onRetry={reload} />;
  }
  if (!event || event.status !== "Published") {
    return <NotFound />;
  }

  const past = event.date < today();
  const facts = [
    { icon: CalendarDays, label: "Date", value: formatDate(event.date) },
    { icon: Clock, label: "Heure", value: formatTime(event.time) },
    { icon: MapPin, label: "Lieu", value: event.location },
    ...(event.organizerName ? [{ icon: UserRound, label: "Organisateur", value: event.organizerName }] : []),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/events" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand">
        <ArrowLeft className="size-4" aria-hidden /> Tous les événements
      </Link>

      <EventCover eventId={event.eventId} date={event.date} title={event.title} large className="h-56 rounded-3xl md:h-72" />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          {past && <Chip className="mb-3">Événement terminé</Chip>}
          <h1 className="text-3xl font-bold md:text-4xl">{event.title}</h1>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
                  <dd className="font-semibold text-ink first-letter:uppercase">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          {event.description && (
            <section className="mt-8" aria-labelledby="about-event">
              <h2 id="about-event" className="mb-2 text-xl font-bold">
                À propos de l’événement
              </h2>
              <p className="leading-relaxed whitespace-pre-line">{event.description}</p>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Booking eventId={event.eventId} tickets={event.tickets} closed={past} onBooked={reload} />
        </aside>
      </div>
    </div>
  );
}

function Booking({
  eventId,
  tickets,
  closed,
  onBooked,
}: {
  eventId: number;
  tickets: Ticket[];
  closed: boolean;
  onBooked: () => void;
}) {
  const router = useRouter();
  const session = useSession();
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [booked, setBooked] = useState(false);

  const limitOf = (ticket: Ticket) => Math.max(0, Math.min(ticket.maxPerUser, ticket.availableQuantity));
  const quantityOf = (ticket: Ticket) => Math.min(quantities[ticket.ticketId] ?? 0, limitOf(ticket));
  const change = (ticket: Ticket, delta: number) => {
    setBooked(false);
    setQuantities((previous) => ({
      ...previous,
      [ticket.ticketId]: Math.max(0, Math.min(limitOf(ticket), quantityOf(ticket) + delta)),
    }));
  };

  const selection = tickets.filter((ticket) => quantityOf(ticket) > 0);
  const count = selection.reduce((sum, ticket) => sum + quantityOf(ticket), 0);
  const total = selection.reduce((sum, ticket) => sum + quantityOf(ticket) * ticket.price, 0);

  const reserve = async () => {
    if (!session) {
      router.push(`/login?next=${encodeURIComponent(`/events/detail?id=${eventId}`)}`);
      return;
    }
    setSubmitting(true);
    setErrors([]);
    try {
      const { data: me } = await api.get<Me>("/users/me");
      const failures: string[] = [];
      const remaining: Record<number, number> = {};
      // une réservation par type de billet ; on continue si l'une échoue
      for (const ticket of selection) {
        try {
          await api.post("/reservation/user/partialSave", null, {
            params: { userId: me.idUser, ticketId: ticket.ticketId, quantity: quantityOf(ticket) },
          });
        } catch (error) {
          failures.push(`${TICKET_LABEL[ticket.type]} : ${errorMessage(error)}`);
          remaining[ticket.ticketId] = quantityOf(ticket);
        }
      }
      setQuantities(remaining);
      setErrors(failures);
      setBooked(failures.length < selection.length);
      onBooked();
    } catch (error) {
      setErrors([errorMessage(error)]);
    } finally {
      setSubmitting(false);
    }
  };

  if (tickets.length === 0) {
    return (
      <Card className="p-6 text-center">
        <h2 className="text-lg font-bold">Billetterie bientôt ouverte</h2>
        <p className="mt-1 text-sm text-muted">Les billets de cet événement ne sont pas encore en vente.</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold">Billets</h2>
      {closed && <p className="mt-1 text-sm text-muted">Cet événement est terminé : la billetterie est fermée.</p>}

      <ul className="mt-4 divide-y">
        {tickets.map((ticket) => {
          const quantity = quantityOf(ticket);
          const soldOut = ticket.availableQuantity === 0;
          return (
            <li key={ticket.ticketId} className="flex items-center justify-between gap-3 py-4">
              <div className="min-w-0">
                <p className="font-bold text-ink">{TICKET_LABEL[ticket.type]}</p>
                <p className="text-sm font-semibold text-brand">{formatAriary(ticket.price)}</p>
                <p className="text-xs text-muted">
                  {soldOut
                    ? "Complet"
                    : ticket.availableQuantity <= 20
                      ? `Plus que ${ticket.availableQuantity} place${ticket.availableQuantity > 1 ? "s" : ""}`
                      : `${ticket.maxPerUser} max. par réservation`}
                </p>
              </div>
              {soldOut ? (
                <Chip tone="danger">Complet</Chip>
              ) : (
                !closed && (
                  <div className="flex items-center gap-2" role="group" aria-label={`Quantité ${TICKET_LABEL[ticket.type]}`}>
                    <button
                      type="button"
                      onClick={() => change(ticket, -1)}
                      disabled={quantity === 0}
                      className="grid size-9 place-items-center rounded-xl bg-raised text-ink disabled:opacity-40"
                      aria-label="Retirer un billet"
                    >
                      <Minus className="size-4" aria-hidden />
                    </button>
                    <span className="w-6 text-center font-bold text-ink tabular-nums" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => change(ticket, 1)}
                      disabled={quantity >= limitOf(ticket)}
                      className="grid size-9 place-items-center rounded-xl bg-brand-soft text-brand disabled:opacity-40"
                      aria-label="Ajouter un billet"
                    >
                      <Plus className="size-4" aria-hidden />
                    </button>
                  </div>
                )
              )}
            </li>
          );
        })}
      </ul>

      {!closed && (
        <>
          <div className="mt-2 flex items-center justify-between border-t pt-4">
            <span className="text-muted">
              Total{count > 0 && ` · ${count} billet${count > 1 ? "s" : ""}`}
            </span>
            <span className="text-2xl font-bold text-ink">{formatAriary(total)}</span>
          </div>

          <div className="mt-4 space-y-3">
            {booked && (
              <Alert tone="success">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden /> Réservation enregistrée !
                </span>
              </Alert>
            )}
            {errors.map((message) => (
              <Alert key={message}>{message}</Alert>
            ))}

            {booked && count === 0 ? (
              <ButtonLink href="/reservations" className="w-full">
                Voir mes réservations
              </ButtonLink>
            ) : (
              <Button className="w-full" size="lg" onClick={reserve} loading={submitting} disabled={session !== null && count === 0}>
                {session === null ? "Se connecter pour réserver" : "Réserver"}
              </Button>
            )}
            <p className="text-center text-xs text-muted">
              Réservation validée ensuite par l’organisateur, annulable jusqu’à la veille.
            </p>
          </div>
        </>
      )}
    </Card>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <EmptyState
        icon={<CalendarX className="size-7" aria-hidden />}
        title="Événement introuvable"
        action={
          <ButtonLink href="/events" variant="secondary" size="sm">
            Voir les événements
          </ButtonLink>
        }
      >
        Il a peut-être été retiré ou n’est pas encore publié.
      </EmptyState>
    </div>
  );
}
