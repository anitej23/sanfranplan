import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export interface Expense { id: string; label: string; amount: number; by: string; date: string }

const FAMILIES = 4;
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const field =
  "h-11 w-full rounded-md border border-border bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ExpensesView({ items, onAdd, onRemove }: { items: Expense[]; onAdd: (e: Expense) => void; onRemove: (id: string) => void }) {
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [by, setBy] = useState("");
  const total = items.reduce((s, e) => s + e.amount, 0);

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const a = parseFloat(amount);
    if (!label.trim() || !isFinite(a) || a <= 0) return;
    onAdd({ id: String(Date.now()), label: label.trim(), amount: a, by: by.trim(), date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }) });
    setLabel(""); setAmount("");
  };

  return (
    <div className="space-y-3 px-4 pt-3">
      <h2 className="text-base font-semibold">Expenses</h2>
      <Card className="grid grid-cols-2 divide-x divide-border p-3 text-center">
        <div><p className="text-xs text-muted-foreground">Total</p><p className="text-xl font-bold">{money(total)}</p></div>
        <div><p className="text-xs text-muted-foreground">Per family ({FAMILIES})</p><p className="text-xl font-bold">{money(total / FAMILIES)}</p></div>
      </Card>
      <form onSubmit={submit} className="space-y-2">
        <input className={field} placeholder="What for (parking, lunch, tickets)" value={label} onChange={(e) => setLabel(e.target.value)} />
        <div className="grid grid-cols-2 gap-2">
          <input className={field} placeholder="Amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <input className={field} placeholder="Paid by" value={by} onChange={(e) => setBy(e.target.value)} />
        </div>
        <Button type="submit" className="w-full">Add expense</Button>
      </form>
      <p className="text-xs text-muted-foreground">Saved on this phone only. Use Export in the header to share the list.</p>
      <div className="space-y-2">
        {items.length === 0 && <p className="text-sm text-muted-foreground">No expenses yet.</p>}
        {items.map((e) => (
          <Card key={e.id} className="flex items-center justify-between gap-3 p-3">
            <div className="min-w-0">
              <p className="truncate font-medium">{e.label}</p>
              <p className="text-xs text-muted-foreground">{e.date}{e.by && ` · ${e.by}`}</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-semibold">{money(e.amount)}</span>
              <button aria-label="Delete expense" onClick={() => onRemove(e.id)} className="grid h-10 w-10 place-items-center rounded-md hover:bg-muted">
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
