import type { Stop } from "@/data/types";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface Props {
  stop: Stop | null;
  value: string;
  onChange: (v: string) => void;
  onClose: () => void;
}

export function NotesDialog({ stop, value, onChange, onClose }: Props) {
  return (
    <Dialog open={!!stop} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogTitle className="pr-8 text-base font-semibold">Notes: {stop?.title}</DialogTitle>
        <DialogDescription className="mt-1 text-sm text-muted-foreground">
          Saved on this phone only. Reservation numbers, parking spots, who is driving.
        </DialogDescription>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          placeholder="Type a note"
          className="mt-3 w-full rounded-md border border-border bg-background p-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <Button className="mt-3 w-full" onClick={onClose}>Done</Button>
      </DialogContent>
    </Dialog>
  );
}
