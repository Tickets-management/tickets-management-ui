import type { Metadata } from "next";
import { LayoutDashboard, Server, ShieldCheck, Ticket } from "lucide-react";
import { ButtonLink, Card } from "@/components/ui";

export const metadata: Metadata = { title: "À propos" };

const PARTS = [
  {
    icon: Ticket,
    title: "Site public",
    text: "Le site que vous visitez : catalogue des événements, réservation de billets et suivi de ses réservations.",
    stack: "Next.js 16 · React 19 · Tailwind CSS 4",
    repo: "tickets-management-ui",
  },
  {
    icon: LayoutDashboard,
    title: "Tableau de bord",
    text: "L’espace des organisateurs : événements, billets, réservations, comptes et statistiques.",
    stack: "React 19 · React Admin 5 · Recharts",
    repo: "ticket-manage-dashboard",
  },
  {
    icon: Server,
    title: "API REST",
    text: "Le cœur du système : règles de réservation, stocks de billets, authentification et base de données.",
    stack: "Java 21 · Spring Boot 4 · PostgreSQL · Flyway",
    repo: "tickets-manage-api",
  },
];

const RULES = [
  "Un billet ne peut pas être réservé au-delà du stock disponible ni de la limite par personne.",
  "Une annulation rend immédiatement les billets disponibles pour les autres.",
  "Chacun ne voit et n’annule que ses propres réservations ; les organisateurs valident les demandes.",
  "Mots de passe chiffrés (BCrypt) et sessions par jeton JWT à durée limitée.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold md:text-5xl">À propos de Tapakila</h1>
      <p className="mt-4 max-w-3xl text-lg">
        <em>Tapakila</em> signifie « billet » en malgache. C’est une plateforme de billetterie : les organisateurs
        publient leurs événements et leurs billets, le public réserve en ligne, en ariary.
      </p>
      <p className="mt-3 max-w-3xl">
        Le projet a été conçu en équipe à la HEI (Haute École d’Informatique, Antananarivo) en 2025, puis modernisé en
        2026. Les événements affichés sont des données de démonstration.
      </p>

      <h2 className="mt-12 mb-6 text-2xl font-bold">Trois applications, une même API</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {PARTS.map(({ icon: Icon, title, text, stack, repo }) => (
          <Card key={title} className="flex flex-col p-6">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Icon className="size-6" aria-hidden />
            </span>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-1 flex-1 text-sm">{text}</p>
            <p className="mt-4 text-xs font-semibold text-muted">{stack}</p>
            <a
              href={`https://github.com/Tickets-management/${repo}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-sm font-semibold text-brand hover:underline"
            >
              Voir le code →
            </a>
          </Card>
        ))}
      </div>

      <Card className="mt-10 p-6 md:p-8">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
          <ShieldCheck className="size-6 text-brand" aria-hidden /> Ce que garantit le système
        </h2>
        <ul className="space-y-2">
          {RULES.map((rule) => (
            <li key={rule} className="flex gap-3">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
              {rule}
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/events">Découvrir les événements</ButtonLink>
        <ButtonLink href="/register" variant="secondary">
          Créer un compte
        </ButtonLink>
      </div>
    </div>
  );
}
