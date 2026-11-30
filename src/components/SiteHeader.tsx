"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Menu, Ticket, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { ButtonLink, buttonClass } from "./ui";
import { useSession } from "@/hooks/useSession";
import { clearSession } from "@/lib/session";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/events", label: "Événements" },
  { href: "/about", label: "À propos" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const session = useSession();
  const [openFor, setOpenFor] = useState<string | null>(null);
  // le menu mobile se referme dès que l'on change de page
  const open = openFor === pathname;

  const logout = () => {
    clearSession();
    setOpenFor(null);
    router.push("/");
  };

  const navLink = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={cn(
        "rounded-xl px-3 py-2 text-sm font-semibold transition-colors hover:text-brand",
        pathname.startsWith(href) ? "text-brand" : "text-ink",
      )}
    >
      {label}
    </Link>
  );

  const account =
    session === undefined ? null : session ? (
      <>
        {navLink("/reservations", "Mes réservations")}
        <button type="button" onClick={logout} className={buttonClass("ghost", "sm")}>
          <LogOut className="size-4" aria-hidden /> Déconnexion
        </button>
      </>
    ) : (
      <>
        {navLink("/login", "Connexion")}
        <ButtonLink href="/register" size="sm">
          Créer un compte
        </ButtonLink>
      </>
    );

  return (
    <header className="sticky top-0 z-40 border-b bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-ink">
          <span className="grid size-9 place-items-center rounded-xl bg-brand text-on-brand">
            <Ticket className="size-5" aria-hidden />
          </span>
          Tapakila
        </Link>

        <nav aria-label="Navigation principale" className="ml-4 hidden items-center gap-1 md:flex">
          {LINKS.map(({ href, label }) => navLink(href, label))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          {account}
          <ThemeToggle />
        </div>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpenFor(open ? null : pathname)}
            className="grid size-10 place-items-center rounded-full text-ink hover:bg-raised"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Menu" className="flex flex-col gap-1 border-t px-4 py-3 md:hidden">
          {LINKS.map(({ href, label }) => navLink(href, label))}
          <div className="mt-2 flex flex-wrap items-center gap-2 border-t pt-3">{account}</div>
        </nav>
      )}
    </header>
  );
}
