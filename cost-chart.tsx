import { type Operation } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function CostChart({ operations }: { operations: Operation[] }) {
  const data = Object.values(
    operations.reduce((acc: Record<string, { name: string; cost: number }>, o) => {
      acc[o.transporteur] ||= { name: o.transporteur, cost: 0 };
      acc[o.transporteur].cost += o.cost;
      return acc;
    }, {})
  );

  return (
    <div className="glass rounded-3xl p-5">
      <h2 className="mb-4 font-bold text-cyan-100">Coût par transporteur</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <XAxis dataKey="name" hide />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
          <Tooltip
            formatter={(v: number) => formatCurrency(v)}
            contentStyle={{ background: "#020617", border: "1px solid #164e63", borderRadius: 12, color: "#e2e8f0" }}
            labelStyle={{ color: "#94a3b8" }}
          />
          <Bar dataKey="cost" fill="#22d3ee" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
