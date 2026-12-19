import { Navigation } from "lucide-react";
import { BOOKINGS, DAYS, EXTRAS, FOOD, FOOD_NOTE } from "@/data/trip";
import { isStop } from "@/data/types";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { directionsUrl } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Sub = "starred" | "bookings" | "food" | "extras";
const SUBS: [Sub, string][] = [["starred", "Starred"], ["bookings", "Bookings"], ["food", "Food"], ["extras", "Extras"]];

function Rows({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="space-y-2">
      {rows.map(([a, b, c]) => (
        <Card key={a} className="p-3">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-semibold">{a}</p>
            <p className="shrink-0 text-xs text-muted-foreground">{b}</p>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{c}</p>
        </Card>
      ))}
    </div>
  );
}

interface Props {
  saved: string[];
  booked: string[];
  onToggleBooked: (name: string) => void;
}

export function SavedView({ saved, booked, onToggleBooked }: Props) {
  const [sub, setSub] = useState<Sub>("starred");
  const all = DAYS.flatMap((d) => d.items.filter(isStop).map((s) => ({ s, d })));
  const starred = all.filter(({ s }) => saved.includes(s.id));
  return (
    <div className="px-4 pt-3">
      <h2 className="text-base font-semibold">Saved</h2>
      <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar pb-3">
        {SUBS.map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSub(id)}
            className={cn(
              "min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-medium",
              sub === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {sub === "starred" &&
        (starred.length ? (
          <div className="space-y-2">
            {starred.map(({ s, d }) => (
              <Card key={s.id} className="flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{s.title}</p>
                  <p className="text-xs text-muted-foreground">{d.label} · {s.time}</p>
                </div>
                <a href={directionsUrl(s)} target="_blank" rel="noreferrer" className={buttonVariants({ size: "sm" })}>
                  <Navigation className="h-4 w-4" />Go
                </a>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Tap the star on a stop to save it here.</p>
        ))}

      {sub === "bookings" && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Check things off as you book them.</p>
          {BOOKINGS.map(([name, when, note]) => {
            const done = booked.includes(name);
            return (
              <Card key={name} className="p-3">
                <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={done} onChange={() => onToggleBooked(name)} className="mt-1 h-5 w-5 accent-[hsl(var(--primary))]" />
                  <span className={cn("min-w-0 flex-1", done && "opacity-50")}>
                    <span className="flex items-baseline justify-between gap-2">
                      <span className={cn("font-semibold", done && "line-through")}>{name}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">{when}</span>
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{note}</span>
                  </span>
                </label>
              </Card>
            );
          })}
        </div>
      )}

      {sub === "food" && (<><p className="mb-2 text-sm text-muted-foreground">{FOOD_NOTE}</p><Rows rows={FOOD} /></>)}
      {sub === "extras" && (<><p className="mb-2 text-sm text-muted-foreground">Add these if there is time.</p><Rows rows={EXTRAS} /></>)}
    </div>
  );
}
