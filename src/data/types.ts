export type Category =
  | "sights"
  | "food"
  | "nature"
  | "museum"
  | "wine"
  | "culture"
  | "adventure"
  | "travel";

export interface Transit {
  mode: "drive" | "walk" | "cable car";
  /** Shown as written, for example "15 min" or "3.5 to 6 hr". */
  dur: string;
  note?: string;
  cost?: string;
}

export interface Stop {
  id: string;
  type?: "stop";
  time: string;
  title: string;
  category: Category;
  badges?: string[];
  neighborhood?: string;
  duration?: string;
  rating?: string;
  tip?: string;
  lat: number;
  lng: number;
  /** How to get here from the previous pinned stop of the same day. */
  arrive?: Transit;
  ticketUrl?: string;
  optional?: boolean;
  approx?: boolean;
}

export interface Note {
  id: string;
  type: "note";
  time: string;
  title: string;
  tip?: string;
}

export type Item = Stop | Note;

export interface Day {
  id: string;
  date: string;
  short: string;
  label: string;
  title: string;
  base: string;
  drive?: string;
  items: Item[];
}

export const isStop = (i: Item): i is Stop => i.type !== "note";
