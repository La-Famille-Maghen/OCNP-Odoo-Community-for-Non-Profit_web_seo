import { CircleAlert, CircleCheck, CircleDashed, CircleX } from "lucide-react";
import type { NeedStatus } from "@/lib/diagnostic";

const statuses = {
  reussi: { label: "Essai réussi", Icon: CircleCheck, tone: "bg-secondary text-primary" },
  reserve: {
    label: "Réussi avec réserve",
    Icon: CircleAlert,
    tone: "bg-accent text-accent-foreground",
  },
  echec: { label: "En échec", Icon: CircleX, tone: "bg-muted text-muted-foreground" },
  "non-essaye": {
    label: "Pas encore essayé",
    Icon: CircleDashed,
    tone: "bg-muted text-muted-foreground",
  },
} as const;

export function ProofBadge({ status }: { status: NeedStatus }) {
  const { label, Icon, tone } = statuses[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${tone}`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}
