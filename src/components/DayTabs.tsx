import type { Day } from "@/data/types";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { stopsOf } from "@/lib/trip-utils";

export function DayTabs({ days, value, onChange }: { days: Day[]; value: string; onChange: (id: string) => void }) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList aria-label="Trip days">
        {days.map((d, i) => {
          const n = stopsOf(d).length;
          const active = d.id === value;
          return (
            <TabsTrigger key={d.id} value={d.id}>
              <span className="leading-tight">Day {i + 1}</span>
              <span className="text-[11px] font-normal leading-tight opacity-90">
                {active ? `Active • ${n} Stop${n === 1 ? "" : "s"}` : d.short}
              </span>
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
