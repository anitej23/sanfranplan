import { ChevronDown, Clock, ExternalLink, Eye, MapPin, MapPinned, Navigation, Star, StickyNote, Ticket } from "lucide-react";
import type { Stop } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { buttonVariants, Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { SEE } from "@/data/see";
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
  onShowMap?: () => void;
  compact?: boolean;
}

export function StopCard({ stop, active, hasNote, saved, onSelect, onNotes, onToggleSave, onShowMap, compact }: Props) {
  const cat = CATEGORY[stop.category];
  const see = SEE[stop.id];
  return (
    <Card
      id={`card-${stop.id}`}
      onClick={onSelect}
      className={cn("scroll-mt-28 cursor-pointer transition-shadow", active && "ring-2 ring-primary", stop.optional && "border-dashed")}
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
          {stop.approx && <Badge className="bg-muted text-muted-foreground">Pin approximate</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {stop.duration && <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{stop.duration}</span>}
          {stop.neighborhood && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{stop.neighborhood}</span>}
          {stop.rating && <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" />{stop.rating}</span>}
        </div>
        {stop.tip && !compact && <p className="mt-2 text-sm leading-relaxed">{stop.tip}</p>}
        {see && (
          <Collapsible onClick={(e) => e.stopPropagation()} className="mt-3">
            <CollapsibleTrigger className="group flex min-h-[44px] w-full items-center justify-between rounded-md border border-border bg-muted px-3 text-sm font-medium">
              <span className="inline-flex items-center gap-2"><Eye className="h-4 w-4 text-primary" />What to see and look for</span>
              <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <ul className="mt-2 space-y-1.5 px-1 text-sm leading-relaxed">
                {see.map((t) => (
                  <li key={t} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /><span>{t}</span></li>
                ))}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>
      <CardFooter onClick={(e) => e.stopPropagation()}>
        <a href={directionsUrl(stop)} target="_blank" rel="noreferrer" className={buttonVariants({ size: "sm" })}>
          <Navigation className="h-4 w-4" />Directions
        </a>
        {onShowMap && (
          <Button size="sm" variant="outline" onClick={onShowMap}><MapPinned className="h-4 w-4" />Map</Button>
        )}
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
