import { Compass } from "lucide-react";
import { ButtonLink, EmptyState } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <EmptyState
        icon={<Compass className="size-7" aria-hidden />}
        title="Page introuvable"
        action={<ButtonLink href="/">Retour à l’accueil</ButtonLink>}
      >
        Le lien est peut-être erroné, ou la page a été déplacée.
      </EmptyState>
    </div>
  );
}
