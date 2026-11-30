import Link from "next/link";
import { Ticket } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 font-bold text-ink">
          <Ticket className="size-4 text-brand" aria-hidden /> Tapakila
          <span className="font-normal text-muted">· billetterie d’événements à Madagascar</span>
        </div>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/events" className="hover:text-brand">
            Événements
          </Link>
          <Link href="/about" className="hover:text-brand">
            À propos
          </Link>
          <a href="https://github.com/Tickets-management" className="hover:text-brand" target="_blank" rel="noreferrer">
            Code source
          </a>
        </nav>
      </div>
    </footer>
  );
}
