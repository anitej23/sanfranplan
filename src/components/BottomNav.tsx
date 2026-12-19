import { Bookmark, CalendarDays, Map as MapIcon, MoreHorizontal, Utensils, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

export type View = "itinerary" | "map" | "food" | "saved" | "expenses" | "more";

const ITEMS: { id: View; label: string; Icon: typeof MapIcon }[] = [
  { id: "itinerary", label: "Itinerary", Icon: CalendarDays },
  { id: "map", label: "Map", Icon: MapIcon },
  { id: "food", label: "Food", Icon: Utensils },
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
                "flex min-h-[56px] w-full flex-col items-center justify-center gap-0.5 text-[10.5px] font-medium",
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
