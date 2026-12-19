import { Footprints, Car, TramFront } from "lucide-react";
import type { Day, Stop, Transit } from "@/data/types";
import { isStop } from "@/data/types";
import { fmtMiles, pos, roadMiles } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { StopCard } from "./StopCard";

const MODE = {
  drive: { label: "Drive", Icon: Car },
  walk: { label: "Walk", Icon: Footprints },
  "cable car": { label: "Cable car", Icon: TramFront },
} as const;

function Connector({ t, from, to }: { t: Transit; from: Stop; to: Stop }) {
  const { label, Icon } = MODE[t.mode];
  const dist = fmtMiles(roadMiles(pos(from), pos(to)));
  return (
    <div className="flex gap-3">
      <div className="relative flex w-9 shrink-0 justify-center"><div className="absolute inset-y-0 w-px bg-border" /></div>
      <div className="my-1 flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span className="font-medium text-foreground">{label}</span>
        <span>• {t.dur}</span>
        <span>• ~{dist}</span>
        {t.cost && <span>• {t.cost}</span>}
        {t.note && <span className="basis-full">{t.note}</span>}
      </div>
    </div>
  );
}

interface Props {
  day: Day;
  activeId: string | null;
  notes: Record<string, string>;
  saved: string[];
  onSelect: (id: string) => void;
  onNotes: (stop: Stop) => void;
  onToggleSave: (id: string) => void;
  onShowMap: (id: string) => void;
}

export function Timeline({ day, activeId, notes, saved, onSelect, onNotes, onToggleSave, onShowMap }: Props) {
  let n = 0;
  let prev: Stop | null = null;
  const lastIdx = day.items.length - 1;
  return (
    <div className="px-3 pb-4 pt-3">
      {day.items.map((item, idx) => {
        const last = idx === lastIdx;
        if (!isStop(item)) {
          return (
            <div key={item.id} className="flex gap-3">
              <div className="relative flex w-9 shrink-0 justify-center">
                <div className={cn("absolute w-px bg-border", last ? "top-0 h-4" : "inset-y-0")} />
                <div className="relative mt-3.5 h-3 w-3 rounded-full border-2 border-muted-foreground bg-background" />
              </div>
              <div className="mb-3 min-w-0 flex-1 rounded-lg border border-dashed border-border px-3 py-2 text-sm">
                <span className="font-semibold text-primary">{item.time}</span>
                <span className="ml-2 font-medium">{item.title}</span>
                {item.tip && <p className="mt-0.5 text-muted-foreground">{item.tip}</p>}
              </div>
            </div>
          );
        }
        n += 1;
        const from = prev;
        prev = item;
        return (
          <div key={item.id}>
            {item.arrive && from && <Connector t={item.arrive} from={from} to={item} />}
            <div className="flex gap-3">
              <div className="relative flex w-9 shrink-0 justify-center">
                <div className={cn("absolute w-px bg-border", last ? "top-0 h-6" : "inset-y-0")} />
                <div
                  className={cn(
                    "relative mt-3 grid h-8 w-8 place-items-center rounded-full border-2 text-sm font-bold",
                    item.id === activeId ? "border-primary bg-primary text-primary-foreground" : "border-primary bg-card text-foreground"
                  )}
                >
                  {n}
                </div>
              </div>
              <div className="mb-3 min-w-0 flex-1">
                <StopCard
                  stop={item}
                  active={item.id === activeId}
                  hasNote={!!notes[item.id]?.trim()}
                  saved={saved.includes(item.id)}
                  onSelect={() => onSelect(item.id)}
                  onNotes={() => onNotes(item)}
                  onToggleSave={() => onToggleSave(item.id)}
                  onShowMap={() => onShowMap(item.id)}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
