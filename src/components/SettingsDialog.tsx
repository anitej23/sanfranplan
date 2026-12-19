import { Monitor, Moon, Sun } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { ThemePref } from "@/hooks/useTheme";

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  pref: ThemePref;
  onPref: (p: ThemePref) => void;
  onReset: () => void;
}

const OPTIONS: { id: ThemePref; label: string; Icon: typeof Sun }[] = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "system", label: "System", Icon: Monitor },
];

export function SettingsDialog({ open, onOpenChange, pref, onPref, onReset }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle className="text-base font-semibold">Settings</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          Your choices are saved on this phone.
        </DialogDescription>
        <p className="mt-4 text-sm font-medium">Appearance</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {OPTIONS.map(({ id, label, Icon }) => (
            <Button key={id} variant={pref === id ? "default" : "outline"} onClick={() => onPref(id)}>
              <Icon className="h-4 w-4" />{label}
            </Button>
          ))}
        </div>
        <p className="mt-4 text-sm font-medium">Offline</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Offline support is not turned on yet. Use Export in the header to save a copy of the trip, notes and expenses.
        </p>
        <Button variant="outline" className="mt-4 w-full" onClick={() => { if (confirm("Clear notes, saved stops and expenses on this phone?")) onReset(); }}>
          Clear my notes, saved stops and expenses
        </Button>
      </DialogContent>
    </Dialog>
  );
}
