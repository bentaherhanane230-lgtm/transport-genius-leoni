import { type Operation } from "@/lib/mock-data";
import { fillRate } from "@/lib/utils";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts";

export default function FillRateChart({ operations }: { operations: Operation[] }) {
  const data = operations.map((o) => ({ name: o.otr, fillRate: fillRate(o.palettes) }));

  return (
    <div className="glass rounded-3xl p-5">
      <h2 className="mb-4 font-bold text-cyan-100">Fill rate: 78 palettes = 100%</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <XAxis dataKey="name" hide />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
          <Tooltip
            contentStyle={{ background: "#020617", border: "1px solid #164e63", borderRadius: 12, color: "#e2e8f0" }}
            labelStyle={{ color: "#94a3b8" }}
          />
          <ReferenceLine y={100} stroke="#22d3ee" strokeDasharray="4 4" />
          <Bar dataKey="fillRate" fill="#f59e0b" radius={[10, 10, 0, 0]} name="Fill Rate %" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
