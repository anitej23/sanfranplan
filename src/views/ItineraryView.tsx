import { useEffect } from "react";
import { Utensils } from "lucide-react";
import type { Day, Stop } from "@/data/types";
import { DAYS } from "@/data/trip";
import { MEALS } from "@/data/food";
import { DayTabs } from "@/components/DayTabs";
import { Timeline } from "@/components/Timeline";
import { Button } from "@/components/ui/button";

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
  onShowMap: (id: string) => void;
  onLunch: () => void;
}

export function ItineraryView({ day, dayId, onDay, selection, onSelect, notes, saved, onNotes, onToggleSave, onShowMap, onLunch }: Props) {
  const meals = MEALS[day.id];
  const hasFood = !!meals && (meals.lunch.length > 0 || (meals.dinner?.length ?? 0) > 0);

  useEffect(() => {
    if (selection.source === "map" && selection.id) {
      document.getElementById(`card-${selection.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selection]);

  return (
    <div>
      <div className="sticky top-0 z-30 border-b border-border bg-background/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <DayTabs days={DAYS} value={dayId} onChange={onDay} />
      </div>
      <div className="flex items-start justify-between gap-3 px-4 pt-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold">{day.label}: {day.title}</h2>
          <p className="text-xs text-muted-foreground">
            {[day.base && `Stay: ${day.base}`, day.drive && `Drive: ${day.drive}`].filter(Boolean).join(" · ")}
          </p>
        </div>
        {hasFood && (
          <Button size="sm" onClick={onLunch} className="shrink-0">
            <Utensils className="h-4 w-4" />Lunch
          </Button>
        )}
      </div>
      <Timeline
        day={day}
        activeId={selection.id}
        notes={notes}
        saved={saved}
        onSelect={(id) => onSelect(id, "card")}
        onNotes={onNotes}
        onToggleSave={onToggleSave}
        onShowMap={onShowMap}
      />
    </div>
  );
}
