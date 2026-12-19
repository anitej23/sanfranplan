import { Download, Moon, Settings, Share2, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TRIP } from "@/data/trip";

interface Props {
  dark: boolean;
  onToggleTheme: () => void;
  onShare: () => void;
  onExport: () => void;
  onSettings: () => void;
}

export function Header({ dark, onToggleTheme, onShare, onExport, onSettings }: Props) {
  return (
    <header className="flex items-start justify-between gap-2 px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)]">
      <div className="min-w-0">
        <h1 className="truncate text-lg font-bold leading-tight">{TRIP.title}</h1>
        <p className="text-xs text-muted-foreground">{TRIP.duration} · {TRIP.range}</p>
        <p className="text-xs text-muted-foreground">{TRIP.party}</p>
      </div>
      <div className="flex shrink-0 gap-0.5">
        <Button variant="ghost" size="iconSm" aria-label="Share" onClick={onShare}><Share2 className="h-[18px] w-[18px]" /></Button>
        <Button variant="ghost" size="iconSm" aria-label="Export trip" onClick={onExport}><Download className="h-[18px] w-[18px]" /></Button>
        <Button variant="ghost" size="iconSm" aria-label="Settings" onClick={onSettings}><Settings className="h-[18px] w-[18px]" /></Button>
        <Button variant="ghost" size="iconSm" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={onToggleTheme}>
          {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </Button>
      </div>
    </header>
  );
}
