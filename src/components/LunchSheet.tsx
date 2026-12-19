import { Star } from "lucide-react";
import type { Day } from "@/data/types";
import { MEALS, RATING_NOTE, type Spot } from "@/data/food";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function SpotRow({ s }: { s: Spot }) {
  return (
    <li className="rounded-lg border border-border bg-card p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold leading-snug">{s.name}</p>
        {s.tag && <Badge className="shrink-0 bg-primary/15 text-primary">{s.tag}</Badge>}
      </div>
      <p className="text-xs text-muted-foreground">{s.area}</p>
      {s.rating && (
        <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary">
          <Star className="h-3.5 w-3.5 fill-primary" />{s.rating}
        </p>
      )}
      <p className="mt-1 text-sm leading-relaxed">{s.note}</p>
    </li>
  );
}

export function MealList({ dayId }: { dayId: string }) {
  const m = MEALS[dayId];
  if (!m) return null;
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{m.when}</p>
      {m.lunch.length > 0 && (
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Lunch</h3>
          <ul className="space-y-2">{m.lunch.map((s) => <SpotRow key={s.name} s={s} />)}</ul>
        </section>
      )}
      {m.dinner && m.dinner.length > 0 && (
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">Dinner ideas</h3>
          <ul className="space-y-2">{m.dinner.map((s) => <SpotRow key={s.name} s={s} />)}</ul>
        </section>
      )}
    </div>
  );
}

/** Bottom sheet with that day's lunch picks. */
export function LunchSheet({ day, open, onOpenChange }: { day: Day; open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bottom-0 left-0 top-auto max-h-[82dvh] w-full max-w-none translate-x-0 translate-y-0 rounded-b-none rounded-t-2xl px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <DialogTitle className="pr-10 text-lg font-semibold">{day.label}: where to eat</DialogTitle>
        <DialogDescription className="sr-only">Lunch and dinner picks for this day</DialogDescription>
        <div className="mt-3"><MealList dayId={day.id} /></div>
        <p className="mt-4 text-xs text-muted-foreground">{RATING_NOTE}</p>
      </DialogContent>
    </Dialog>
  );
}
