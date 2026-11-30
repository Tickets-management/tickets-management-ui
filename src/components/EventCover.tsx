import { cn } from "@/lib/utils";
import { parseDay } from "@/lib/format";

/** Dégradés de la marque : chaque événement garde toujours le même (choisi d'après son id). */
const GRADIENTS = [
  "from-[#422AFB] to-[#868CFF]",
  "from-[#4318FF] to-[#B04DF3]",
  "from-[#1B2559] to-[#5C47FF]",
  "from-[#3965FF] to-[#22C3E6]",
  "from-[#7551FF] to-[#F06FB0]",
];

/** Hachage multiplicatif de Knuth : des id réguliers (1, 51, 101…) donnent des dégradés variés. */
const gradientOf = (id: number) => GRADIENTS[(Math.imul(id, 2654435761) >>> 0) % GRADIENTS.length];

const month = new Intl.DateTimeFormat("fr-FR", { month: "short" });

/** Visuel d'un événement (l'API n'a pas d'images pour l'instant) : dégradé et date en pastille. */
export function EventCover({
  eventId,
  date,
  title,
  className,
  large = false,
}: {
  eventId: number;
  date: string;
  title: string;
  className?: string;
  large?: boolean;
}) {
  const day = parseDay(date);
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br text-white",
        gradientOf(eventId),
        className,
      )}
    >
      {/* motif décoratif */}
      <div aria-hidden className="absolute -top-10 -right-10 size-40 rounded-full bg-white/10" />
      <div aria-hidden className="absolute -bottom-16 left-1/3 size-48 rounded-full bg-white/10" />
      <div
        className={cn(
          "absolute top-4 left-4 flex flex-col items-center rounded-2xl bg-white/90 px-3 py-1.5 text-[#1B2559] shadow-sm",
          large && "top-6 left-6 px-4 py-2",
        )}
      >
        <span className={cn("text-xl leading-none font-bold", large && "text-3xl")}>{day.getDate()}</span>
        <span className="text-xs font-semibold uppercase">{month.format(day).replace(".", "")}</span>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}
