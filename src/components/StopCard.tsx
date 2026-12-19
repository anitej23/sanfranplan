import { Clock, ExternalLink, MapPin, Navigation, Star, StickyNote, Ticket } from "lucide-react";
import type { Stop } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { buttonVariants, Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { directionsUrl } from "@/lib/geo";
import { badgeClass, CATEGORY } from "@/lib/trip-utils";
import { cn } from "@/lib/utils";

interface Props {
  stop: Stop;
  active: boolean;
  hasNote: boolean;
  saved: boolean;
  onSelect: () => void;
  onNotes: () => void;
  onToggleSave: () => void;
  compact?: boolean;
}

export function StopCard({ stop, active, hasNote, saved, onSelect, onNotes, onToggleSave, compact }: Props) {
  const cat = CATEGORY[stop.category];
  return (
    <Card
      id={`card-${stop.id}`}
      onClick={onSelect}
      className={cn("scroll-mt-80 cursor-pointer transition-shadow", active && "ring-2 ring-primary", stop.optional && "border-dashed")}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-primary">{stop.time}</p>
          <button
            aria-label={saved ? "Remove from saved" : "Save this stop"}
            onClick={(e) => { e.stopPropagation(); onToggleSave(); }}
            className="-mr-2 -mt-2 grid h-10 w-10 place-items-center rounded-md hover:bg-muted"
          >
            <Star className={cn("h-5 w-5", saved ? "fill-primary text-primary" : "text-muted-foreground")} />
          </button>
        </div>
        <CardTitle className="-mt-1">{stop.title}</CardTitle>
        <div className="mt-1 flex flex-wrap gap-1.5">
          <Badge className={cat.cls}>{cat.label}</Badge>
          {stop.badges?.map((b) => (
            <Badge key={b} className={badgeClass(b)}>{b}</Badge>
          ))}
          {stop.approx && <Badge className="bg-slate-100 text-slate-700 dark:bg-slate-700/60 dark:text-slate-200">Pin approximate</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {stop.duration && <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{stop.duration}</span>}
          {stop.neighborhood && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{stop.neighborhood}</span>}
          {stop.rating && <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" />{stop.rating}</span>}
        </div>
        {stop.tip && !compact && <p className="mt-2 text-sm leading-relaxed">{stop.tip}</p>}
      </CardContent>
      <CardFooter onClick={(e) => e.stopPropagation()}>
        <a href={directionsUrl(stop)} target="_blank" rel="noreferrer" className={buttonVariants({ size: "sm" })}>
          <Navigation className="h-4 w-4" />Directions
        </a>
        <Button size="sm" variant="outline" onClick={onNotes}>
          <StickyNote className="h-4 w-4" />Notes{hasNote && <span className="ml-0.5 h-2 w-2 rounded-full bg-primary" />}
        </Button>
        {stop.ticketUrl && (
          <a href={stop.ticketUrl} target="_blank" rel="noreferrer" className={buttonVariants({ size: "sm", variant: "outline" })}>
            <Ticket className="h-4 w-4" />View Ticket<ExternalLink className="h-3 w-3 opacity-60" />
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
