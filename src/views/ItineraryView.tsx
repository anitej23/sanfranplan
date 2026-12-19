import { useEffect, useState } from "react";
import type { Day, Stop } from "@/data/types";
import { DAYS } from "@/data/trip";
import { DayTabs } from "@/components/DayTabs";
import { RouteMap } from "@/components/RouteMap";
import { Timeline } from "@/components/Timeline";

export interface Selection { id: string | null; source: "map" | "card" | null }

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
}

export function ItineraryView({ day, dayId, onDay, dark, selection, onSelect, notes, saved, onNotes, onToggleSave }: Props) {
  const [expanded, setExpanded] = useState(false);
  const dayNumber = DAYS.findIndex((d) => d.id === day.id) + 1;

  // Tapping a map pin scrolls its card into view.
  useEffect(() => {
    if (selection.source === "map" && selection.id) {
      document.getElementById(`card-${selection.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selection]);

  return (
    <div>
      <div className="sticky top-0 z-30 border-b border-border bg-background/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="px-3 pt-2">
          <RouteMap
            day={day}
            dayNumber={dayNumber}
            dark={dark}
            activeId={selection.id}
            onSelect={(id) => onSelect(id, "map")}
            heightClass={expanded ? "h-[46dvh]" : "h-[150px]"}
            expanded={expanded}
            onToggleExpand={() => setExpanded((e) => !e)}
          />
        </div>
        <DayTabs days={DAYS} value={dayId} onChange={onDay} />
      </div>
      <div className="px-4 pt-3">
        <h2 className="text-base font-semibold">{day.label}: {day.title}</h2>
        <p className="text-xs text-muted-foreground">
          {[day.base && `Stay: ${day.base}`, day.drive && `Drive: ${day.drive}`].filter(Boolean).join(" · ")}
        </p>
      </div>
      <Timeline
        day={day}
        activeId={selection.id}
        notes={notes}
        saved={saved}
        onSelect={(id) => onSelect(id, "card")}
        onNotes={onNotes}
        onToggleSave={onToggleSave}
      />
    </div>
  );
}
