import { ChevronDown, ExternalLink, Settings } from "lucide-react";
import { CAR_TIPS, FOOD_RULES, RAIN, RAIN_NOTE, SOURCES, TRIP } from "@/data/trip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

function Section({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <Card>
        <CollapsibleTrigger className="group flex min-h-[52px] w-full items-center justify-between px-4 text-left font-semibold">
          {title}
          <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="px-4 pb-4">{children}</CollapsibleContent>
      </Card>
    </Collapsible>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1.5 pl-5 text-sm">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

export function MoreView({ onSettings }: { onSettings: () => void }) {
  return (
    <div className="space-y-3 px-4 pt-3">
      <h2 className="text-base font-semibold">More</h2>
      <Card className="p-4">
        <p className="text-sm font-semibold">Where you are staying</p>
        <p className="mt-1 text-sm text-muted-foreground">{TRIP.hotels}</p>
        <p className="mt-2 text-xs text-muted-foreground">Hotel pins on the map are placeholders. Edit them in src/data/trip.ts.</p>
      </Card>

      <Section title="Rain plan">
        <div className="space-y-3">
          {RAIN.map(([day, wet, swap]) => (
            <div key={day} className="text-sm">
              <p className="font-semibold">{day}</p>
              <p className="text-muted-foreground">If wet: {wet}</p>
              <p>Swap: {swap}</p>
            </div>
          ))}
          <p className="text-sm text-muted-foreground">{RAIN_NOTE}</p>
        </div>
      </Section>
      <Section title="Food rules: veg days and gluten free" defaultOpen><List items={FOOD_RULES} /></Section>
      <Section title="Getting 16 people around"><List items={CAR_TIPS} /></Section>
      <Section title="Sources">
        <ul className="space-y-2 text-sm">
          {SOURCES.map(([t, u]) => (
            <li key={u}>
              <a href={u} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary underline underline-offset-2">
                {t}<ExternalLink className="h-3 w-3" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">Read from search results in December 2026. Holiday hours can change.</p>
      </Section>
      <Button variant="outline" className="w-full" onClick={onSettings}><Settings className="h-4 w-4" />Settings</Button>
    </div>
  );
}
