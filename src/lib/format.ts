import type { ReservationStatus, TicketType } from "./types";

// Intl met une espace fine insécable (U+202F) entre les milliers ; certaines polices ne l'ont pas.
const nbsp = (text: string) => text.replace(/ /g, " ");

const ariary = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** 25000 -> « 25 000 Ar » */
export const formatAriary = (amount: number) => `${nbsp(ariary.format(amount))} Ar`;

/** Date « AAAA-MM-JJ » de l'API, lue en heure locale (et non en UTC). */
export const parseDay = (day: string) => {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
};

export const formatDate = (day: string, options: Intl.DateTimeFormatOptions = { dateStyle: "full" }) =>
  nbsp(new Intl.DateTimeFormat("fr-FR", options).format(parseDay(day)));

/** « 18:00:00 » -> « 18 h 00 » */
export const formatTime = (time: string | null | undefined) => {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  return `${Number(hours)} h ${minutes}`;
};

export const formatDateTime = (iso: string) =>
  nbsp(new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)));

/** Jour courant au format de l'API, pour comparer avec les dates d'événements. */
export const today = () => {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

/** Ville : dernier élément de l'adresse (« Palais des Sports, Mahamasina, Antananarivo » -> « Antananarivo »). */
export const cityOf = (location: string) => location.split(",").pop()?.trim() || location;

export const TICKET_LABEL: Record<TicketType, string> = {
  VIP: "VIP",
  Standard: "Standard",
  Early_Bird: "Early Bird",
};

export const RESERVATION_STATUS: Record<ReservationStatus, { label: string; tone: Tone }> = {
  Pending: { label: "En attente", tone: "warning" },
  Validated: { label: "Confirmée", tone: "success" },
  Rejected: { label: "Annulée", tone: "danger" },
  Archived: { label: "Archivée", tone: "neutral" },
};

export type Tone = "brand" | "success" | "warning" | "danger" | "neutral";

/** Normalise pour la recherche : sans accents ni majuscules. */
export const normalize = (text: string) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
