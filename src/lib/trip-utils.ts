import type { Category, Day, Stop } from "@/data/types";
import { isStop } from "@/data/types";
import { pos, roadMiles } from "./geo";

export const stopsOf = (d: Day): Stop[] => d.items.filter(isStop);

export function routeMiles(d: Day): number {
  const s = stopsOf(d);
  let total = 0;
  for (let i = 1; i < s.length; i++) total += roadMiles(pos(s[i - 1]), pos(s[i]));
  return total;
}

const CAT = "bg-primary/10 text-primary";
export const CATEGORY: Record<Category, { label: string; cls: string }> = {
  sights: { label: "Sights", cls: CAT },
  food: { label: "Food", cls: CAT },
  nature: { label: "Nature", cls: CAT },
  museum: { label: "Museum", cls: CAT },
  wine: { label: "Wine", cls: CAT },
  culture: { label: "Culture", cls: CAT },
  adventure: { label: "Adventure", cls: CAT },
  travel: { label: "Travel", cls: "bg-muted text-muted-foreground" },
};

/** Status badges: red when you must act (book, reserve), plain otherwise. */
export function badgeClass(text: string): string {
  const t = text.toLowerCase();
  if (/(ticket|book|reserve|reservation|timed|call ahead|per-car|chains)/.test(t))
    return "bg-red-600 text-white dark:bg-red-500/90";
  if (/(check|weather|snow|hours|tight|long|fee)/.test(t))
    return "border border-primary/50 text-foreground bg-transparent";
  return "bg-muted text-foreground";
}
