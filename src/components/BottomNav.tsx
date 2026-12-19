import { Bookmark, CalendarDays, Map as MapIcon, MoreHorizontal, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

export type View = "itinerary" | "map" | "saved" | "expenses" | "more";

const ITEMS: { id: View; label: string; Icon: typeof MapIcon }[] = [
  { id: "itinerary", label: "Itinerary", Icon: CalendarDays },
  { id: "map", label: "Map", Icon: MapIcon },
  { id: "saved", label: "Saved", Icon: Bookmark },
  { id: "expenses", label: "Expenses", Icon: Wallet },
  { id: "more", label: "More", Icon: MoreHorizontal },
];

export function BottomNav({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto flex max-w-xl">
        {ITEMS.map(({ id, label, Icon }) => (
          <li key={id} className="flex-1">
            <button
              onClick={() => onChange(id)}
              aria-current={view === id ? "page" : undefined}
              className={cn(
                "flex min-h-[56px] w-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium",
                view === id ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
