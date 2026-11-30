import type { ReactNode } from "react";
import { Card } from "./ui";

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 md:py-20">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 mb-8 text-muted">{subtitle}</p>
      <Card className="p-6 md:p-8">{children}</Card>
    </div>
  );
}

/** Ne garde qu'un chemin interne (« /… ») pour la redirection après connexion. */
export const safeNext = (next: string | null) =>
  next && next.startsWith("/") && !next.startsWith("//") ? next : "/reservations";
