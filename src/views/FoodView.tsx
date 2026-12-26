import { useState } from "react";
import { DAYS } from "@/data/trip";
import { GF_FOOD, GOOD_FOOD, MEALS, RATING_NOTE } from "@/data/food";
import { MealList, SpotRow } from "@/components/LunchSheet";
import { cn } from "@/lib/utils";

type Sub = "lunch" | "gf" | "good";

export function FoodView({ dayId }: { dayId: string }) {
  const [sub, setSub] = useState<Sub>("lunch");
  const [pick, setPick] = useState(MEALS[dayId] && MEALS[dayId].lunch.length ? dayId : "d26");
  const days = DAYS.filter((d) => MEALS[d.id] && (MEALS[d.id].lunch.length > 0 || (MEALS[d.id].dinner?.length ?? 0) > 0));
  return (
    <div className="px-4 pt-3">
      <h2 className="text-base font-semibold">Food</h2>
      <div className="mt-2 flex gap-2 pb-3">
        {([["lunch", "By day"], ["gf", "Gluten free"], ["good", "Famous"]] as [Sub, string][]).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSub(id)}
            className={cn(
              "min-h-[40px] flex-1 rounded-full border px-4 text-sm font-medium",
              sub === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {sub === "lunch" && (
        <>
          <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4 pb-3">
            {days.map((d) => (
              <button
                key={d.id}
                onClick={() => setPick(d.id)}
                className={cn(
                  "min-h-[40px] shrink-0 rounded-lg border px-3 text-sm",
                  pick === d.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                )}
              >
                {d.short}
              </button>
            ))}
          </div>
          <h3 className="mb-2 font-semibold">{DAYS.find((d) => d.id === pick)?.label}: {DAYS.find((d) => d.id === pick)?.title}</h3>
          <MealList dayId={pick} />
        </>
      )}

      {sub === "gf" && (
        <>
          <p className="mb-2 text-sm text-muted-foreground">Say celiac when you order. Ask about shared fryers and GF soy sauce.</p>
          <ul className="space-y-2">{GF_FOOD.map((s) => <SpotRow key={s.name} s={s} />)}</ul>
        </>
      )}

      {sub === "good" && (
        <div className="space-y-5">
          {GOOD_FOOD.map((g) => (
            <section key={g.title}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">{g.title}</h3>
              <ul className="space-y-2">{g.spots.map((s) => <SpotRow key={s.name} s={s} />)}</ul>
            </section>
          ))}
        </div>
      )}
      <p className="mt-5 text-xs text-muted-foreground">{RATING_NOTE}</p>
    </div>
  );
}
