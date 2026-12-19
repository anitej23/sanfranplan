import type { Day, Stop } from "@/data/types";
import { DAYS } from "@/data/trip";
import { DayTabs } from "@/components/DayTabs";
import { RouteMap } from "@/components/RouteMap";
import { StopCard } from "@/components/StopCard";
import { stopsOf } from "@/lib/trip-utils";
import type { Selection } from "./ItineraryView";
import { cn } from "@/lib/utils";

interface Props {
  day: Day;
  dayId: string;
  onDay: (id: string) => void;
  dark: boolean;
  selection: Selection;
  onSelect: (id: string, source: "map" | "card") => void;
  notes: Record<string, string>;
  saved: string[];
  onNotes: (s: Stop) => void;
  onToggleSave: (id: string) => void;
  onShowMap?: (id: string) => void;
}

export function MapView({ day, dayId, onDay, dark, selection, onSelect, notes, saved, onNotes, onToggleSave }: Props) {
  const stops = stopsOf(day);
  const active = stops.find((s) => s.id === selection.id) ?? null;
  const dayNumber = DAYS.findIndex((d) => d.id === day.id) + 1;
  return (
    <div>
      <DayTabs days={DAYS} value={dayId} onChange={onDay} />
      <div className="px-3">
        <RouteMap day={day} dayNumber={dayNumber} dark={dark} activeId={selection.id} onSelect={(id) => onSelect(id, "map")} heightClass="h-[52dvh]" />
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-3 py-3">
        {stops.map((s, i) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id, "card")}
            className={cn(
              "flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-3 text-sm",
              s.id === selection.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            )}
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-background/20 text-xs font-bold">{i + 1}</span>
            <span className="max-w-[9rem] truncate">{s.title}</span>
          </button>
        ))}
      </div>
      <div className="px-3">
        {active ? (
          <StopCard
            stop={active}
            active
            hasNote={!!notes[active.id]?.trim()}
            saved={saved.includes(active.id)}
            onSelect={() => {}}
            onNotes={() => onNotes(active)}
            onToggleSave={() => onToggleSave(active.id)}
          />
        ) : (
          <p className="text-sm text-muted-foreground">{stops.length ? "Tap a pin or a stop to see details." : "This day has no pinned stops."}</p>
        )}
      </div>
    </div>
  );
}
