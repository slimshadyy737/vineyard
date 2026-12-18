"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Patch, Reading } from "@/db/schema";

const COLORS = ["#22c55e", "#f59e0b", "#ef4444", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1"];

function formatTime(timestamp: string | Date): string {
  const d = new Date(timestamp);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

interface ChartDataPoint {
  time: string;
  [key: string]: string | number;
}

function buildChartData(
  readings: Reading[],
  patches: Pick<Patch, "id" | "name">[],
  valueKey: keyof Reading
): ChartDataPoint[] {
  const patchMap = new Map<number, { name: string; readings: { time: string; value: number }[] }>();

  readings
    .filter((r) => r[valueKey] !== undefined && r[valueKey] !== null)
    .forEach((r) => {
      const val = r[valueKey] as number;
      const patch = patches.find((p) => p.id === r.patchId);
      if (!patch) return;
      if (!patchMap.has(r.patchId)) {
        patchMap.set(r.patchId, { name: patch.name, readings: [] });
      }
      patchMap.get(r.patchId)!.readings.push({
        time: formatTime(r.timestamp),
        value: val,
      });
    });

  const chartData: Record<string, ChartDataPoint> = {};
  patchMap.forEach(({ name, readings: rdgs }) => {
    const displayName = name.replace(/R\d-C\d:/, "").replace(/Field \w\s*—\s*/, "").trim();
    rdgs.forEach((r) => {
      if (!chartData[r.time]) chartData[r.time] = { time: r.time };
      chartData[r.time][displayName] = r.value;
    });
  });

  return Object.values(chartData).sort((a, b) =>
    new Date(`2026-01-01 ${a.time}`).getTime() - new Date(`2026-01-01 ${b.time}`).getTime()
  );
}

function getDisplayNames(patchMap: Map<number, { name: string }>, limit: number): string[] {
  return Array.from(patchMap.entries())
    .slice(0, limit)
    .map(([, { name }]) => name.replace(/R\d-C\d:/, "").replace(/Field \w\s*—\s*/, "").trim());
}

interface TimeSeriesChartProps {
  readings: Reading[];
  patches: Pick<Patch, "id" | "name">[];
  valueKey: keyof Reading;
  title: string;
  subtitle: string;
  unit: string;
  yDomain: [number, number];
  chartType?: "line" | "area";
  maxLines?: number;
}

export function TimeSeriesChart({
  readings,
  patches,
  valueKey,
  title,
  subtitle,
  unit,
  yDomain,
  chartType = "area",
  maxLines = 6,
}: TimeSeriesChartProps) {
  const chartData = buildChartData(readings, patches, valueKey);

  const patchMap = new Map<number, { name: string }>();
  readings.forEach((r) => {
    const patch = patches.find((p) => p.id === r.patchId);
    if (patch) patchMap.set(r.patchId, { name: patch.name });
  });
  const displayNames = getDisplayNames(patchMap, maxLines);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="p-5 border-b border-slate-200">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
      </div>
      <div className="p-5 h-64">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "area" ? (
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis domain={yDomain} tick={{ fontSize: 11 }} stroke="#94a3b8" unit={unit} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "12px",
                }}
                labelStyle={{ fontWeight: 600, color: "#1e293b" }}
              />
              {displayNames.map((name, idx) => (
                <Area
                  key={name}
                  type="monotone"
                  dataKey={name}
                  stroke={COLORS[idx % COLORS.length]}
                  fill={COLORS[idx % COLORS.length]}
                  fillOpacity={0.1}
                  strokeWidth={2}
                  dot={false}
                  name={name}
                />
              ))}
            </AreaChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis domain={yDomain} tick={{ fontSize: 11 }} stroke="#94a3b8" unit={unit} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  fontSize: "12px",
                }}
                labelStyle={{ fontWeight: 600, color: "#1e293b" }}
              />
              {displayNames.map((name, idx) => (
                <Line
                  key={name}
                  type="monotone"
                  dataKey={name}
                  stroke={COLORS[idx % COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                  name={name}
                />
              ))}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
