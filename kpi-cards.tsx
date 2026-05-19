import { AlertTriangle, CheckCircle2, Euro, Package, Target, Truck } from "lucide-react";
import { type Operation, realFileSummary } from "@/lib/mock-data";
import { fillRate, formatCurrency } from "@/lib/utils";

export default function KpiCards({ operations }: { operations: Operation[] }) {
  const totalCost = operations.reduce((s, o) => s + o.cost, 0);
  const budget = operations.reduce((s, o) => s + o.budget, 0);
  const late = operations.filter((o) => o.status === "Retard").length;
  const delivered = operations.filter((o) => o.status === "Livré").length;
  const pallets = operations.reduce((s, o) => s + o.palettes, 0);
  const avgFill = operations.length > 0 ? Math.round(operations.reduce((s, o) => s + fillRate(o.palettes), 0) / operations.length) : 0;

  const cards = [
    { title: "Tracking réel", value: realFileSummary.trackingOperations, subtitle: "494 lignes fichier", Icon: Truck },
    { title: "OTD sample", value: `${operations.length > 0 ? Math.round((delivered / operations.length) * 100) : 0}%`, subtitle: "Livré / total", Icon: CheckCircle2 },
    { title: "Retards", value: late, subtitle: "À traiter", Icon: AlertTriangle },
    { title: "Cost sample", value: formatCurrency(totalCost), subtitle: `Gap ${formatCurrency(totalCost - budget)}`, Icon: Euro },
    { title: "Palettes sample", value: pallets, subtitle: `${avgFill}% fill rate`, Icon: Package },
    { title: "Coût régulier réel", value: formatCurrency(realFileSummary.regularCost), subtitle: "363 opérations", Icon: Target },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-6">
      {cards.map(({ title, value, subtitle, Icon }) => (
        <div key={title} className="glass rounded-3xl p-5">
          <div className="mb-4 flex items-center justify-between text-slate-400">
            <span className="text-xs uppercase tracking-wider">{title}</span>
            <Icon className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="text-2xl font-black text-white">{value}</div>
          <div className="mt-1 text-xs text-slate-500">{subtitle}</div>
        </div>
      ))}
    </div>
  );
}
