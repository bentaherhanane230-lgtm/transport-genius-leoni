import { type Operation } from "@/lib/mock-data";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export default function ETAChart({ operations }: { operations: Operation[] }) {
  const data = Object.values(
    operations.reduce((acc: Record<string, { week: string; total: number; delivered: number; otd: number }>, o) => {
      acc[o.week] ||= { week: o.week, total: 0, delivered: 0, otd: 0 };
      acc[o.week].total++;
      if (o.status === "Livré") acc[o.week].delivered++;
      acc[o.week].otd = Math.round((acc[o.week].delivered / acc[o.week].total) * 100);
      return acc;
    }, {})
  );

  return (
    <div className="glass rounded-3xl p-5">
      <h2 className="mb-4 font-bold text-cyan-100">OTD / ETA par semaine</h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="week" tick={{ fill: "#94a3b8", fontSize: 11 }} />
          <YAxis domain={[0, 100]} tick={{ fill: "#94a3b8", fontSize: 11 }} />
          <Tooltip
            contentStyle={{ background: "#020617", border: "1px solid #164e63", borderRadius: 12, color: "#e2e8f0" }}
            labelStyle={{ color: "#94a3b8" }}
          />
          <Line dataKey="otd" stroke="#22c55e" strokeWidth={3} dot={{ fill: "#22c55e", r: 4 }} name="OTD %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
