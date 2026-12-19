import { useMemo, useState } from "react";
import { DAYS, TRIP } from "@/data/trip";
import type { Stop } from "@/data/types";
import { isStop } from "@/data/types";
import { BottomNav, type View } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { NotesDialog } from "@/components/NotesDialog";
import { SettingsDialog } from "@/components/SettingsDialog";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useTheme } from "@/hooks/useTheme";
import { ExpensesView, type Expense } from "@/views/ExpensesView";
import { ItineraryView, type Selection } from "@/views/ItineraryView";
import { FoodView } from "@/views/FoodView";
import { LunchSheet } from "@/components/LunchSheet";
import { MapView } from "@/views/MapView";
import { MoreView } from "@/views/MoreView";
import { SavedView } from "@/views/SavedView";

function initialDay(): string {
  const d = new Date();
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return DAYS.find((x) => x.date === iso)?.id ?? DAYS[0].id;
}

export default function App() {
  const theme = useTheme();
  const [view, setView] = useState<View>("itinerary");
  const [dayId, setDayId] = useState(initialDay);
  const [selection, setSelection] = useState<Selection>({ id: null, source: null });
  const [notes, setNotes] = useLocalStorage<Record<string, string>>("sf-notes", {});
  const [saved, setSaved] = useLocalStorage<string[]>("sf-saved", []);
  const [booked, setBooked] = useLocalStorage<string[]>("sf-booked", []);
  const [expenses, setExpenses] = useLocalStorage<Expense[]>("sf-expenses", []);
  const [notesFor, setNotesFor] = useState<Stop | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lunchOpen, setLunchOpen] = useState(false);
  const [toast, setToast] = useState("");

  const day = useMemo(() => DAYS.find((d) => d.id === dayId) ?? DAYS[0], [dayId]);

  const say = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const pickDay = (id: string) => { setDayId(id); setSelection({ id: null, source: null }); };
  const select = (id: string, source: "map" | "card") => setSelection({ id, source });
  const showOnMap = (id: string) => { setSelection({ id, source: "card" }); setView("map"); };
  const toggleSave = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleBooked = (n: string) => setBooked((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));

  const share = async () => {
    const url = location.href.split("#")[0];
    try {
      if (navigator.share) await navigator.share({ title: TRIP.title, url });
      else { await navigator.clipboard.writeText(url); say("Link copied"); }
    } catch { /* share cancelled */ }
  };

  const exportTrip = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      trip: TRIP,
      days: DAYS.map((d) => ({ ...d, items: d.items.map((i) => (isStop(i) ? { ...i, note: notes[i.id] ?? "" } : i)) })),
      savedStops: saved,
      bookedItems: booked,
      expenses,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sf-trip.json";
    a.click();
    URL.revokeObjectURL(a.href);
    say("Trip exported");
  };

  const reset = () => { setNotes({}); setSaved([]); setBooked([]); setExpenses([]); setSettingsOpen(false); say("Cleared"); };

  const shared = { day, dayId, onDay: pickDay, dark: theme.dark, selection, onSelect: select, notes, saved, onNotes: setNotesFor, onToggleSave: toggleSave, onShowMap: showOnMap };

  return (
    <div className="mx-auto min-h-dvh max-w-xl pb-[calc(72px+env(safe-area-inset-bottom))]">
      <ErrorBoundary resetKey={view}>
      {view !== "itinerary" && (
        <Header dark={theme.dark} onToggleTheme={theme.toggle} onShare={share} onExport={exportTrip} onSettings={() => setSettingsOpen(true)} />
      )}
      {view === "itinerary" && (
        <>
          <Header dark={theme.dark} onToggleTheme={theme.toggle} onShare={share} onExport={exportTrip} onSettings={() => setSettingsOpen(true)} />
          <ItineraryView {...shared} onLunch={() => setLunchOpen(true)} />
        </>
      )}
      {view === "map" && <MapView {...shared} />}
      {view === "food" && <FoodView dayId={dayId} />}
      {view === "saved" && <SavedView saved={saved} booked={booked} onToggleBooked={toggleBooked} />}
      {view === "expenses" && (
        <ExpensesView items={expenses} onAdd={(e) => setExpenses((x) => [e, ...x])} onRemove={(id) => setExpenses((x) => x.filter((e) => e.id !== id))} />
      )}
      {view === "more" && <MoreView onSettings={() => setSettingsOpen(true)} />}

      </ErrorBoundary>

      <BottomNav view={view} onChange={setView} />

      <NotesDialog
        stop={notesFor}
        value={notesFor ? notes[notesFor.id] ?? "" : ""}
        onChange={(v) => notesFor && setNotes((n) => ({ ...n, [notesFor.id]: v }))}
        onClose={() => setNotesFor(null)}
      />
      <LunchSheet day={day} open={lunchOpen} onOpenChange={setLunchOpen} />
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} pref={theme.pref} onPref={theme.setPref} onReset={reset} />

      {toast && (
        <div role="status" className="fixed inset-x-0 bottom-[calc(76px+env(safe-area-inset-bottom))] z-50 mx-auto w-fit rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
