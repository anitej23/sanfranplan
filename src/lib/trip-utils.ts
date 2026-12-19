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

export const CATEGORY: Record<Category, { label: string; cls: string }> = {
  sights: { label: "Sights", cls: "bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200" },
  food: { label: "Food", cls: "bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-200" },
  nature: { label: "Nature", cls: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200" },
  museum: { label: "Museum", cls: "bg-violet-100 text-violet-900 dark:bg-violet-500/20 dark:text-violet-200" },
  wine: { label: "Wine", cls: "bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-500/20 dark:text-fuchsia-200" },
  culture: { label: "Culture", cls: "bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200" },
  adventure: { label: "Adventure", cls: "bg-orange-100 text-orange-900 dark:bg-orange-500/20 dark:text-orange-200" },
  travel: { label: "Travel", cls: "bg-slate-200 text-slate-800 dark:bg-slate-500/25 dark:text-slate-200" },
};

/** Status badges get a color by meaning: action needed, free, or neutral. */
export function badgeClass(text: string): string {
  const t = text.toLowerCase();
  if (/(ticket|book|reserve|reservation|timed|call ahead|per-car|chains)/.test(t))
    return "bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200";
  if (/(check|weather|snow|hours|tight|long|fee)/.test(t))
    return "bg-yellow-100 text-yellow-900 dark:bg-yellow-400/15 dark:text-yellow-200";
  if (/free/.test(t)) return "bg-green-100 text-green-900 dark:bg-green-500/20 dark:text-green-200";
  return "bg-slate-100 text-slate-800 dark:bg-slate-700/60 dark:text-slate-200";
}
