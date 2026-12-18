"use client";

import { Patch } from "@/db/schema";

interface PatchGridProps {
  patches: Patch[];
  vineyardId?: number;
}

function getRiskColor(risk: number): string {
  if (risk >= 70) return "bg-red-500";
  if (risk >= 50) return "bg-orange-500";
  if (risk >= 30) return "bg-amber-500";
  if (risk >= 15) return "bg-lime-500";
  return "bg-vine-500";
}

function getRiskLabel(risk: number): string {
  if (risk >= 70) return "Critical";
  if (risk >= 50) return "High";
  if (risk >= 30) return "Moderate";
  if (risk >= 15) return "Low";
  return "Minimal";
}

export default function PatchGrid({ patches, vineyardId }: PatchGridProps) {
  const filteredPatches = vineyardId
    ? patches.filter((p) => p.vineyardId === vineyardId)
    : patches;

  const rows = [...new Set(filteredPatches.map((p) => p.row))].sort();
  const cols = [...new Set(filteredPatches.map((p) => p.col))].sort();

  // Simulated risk scores for demo
  const riskScores: Record<string, number> = {};
  filteredPatches.forEach((patch) => {
    const seed = patch.name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const base = (seed * 13 + patch.row * 23 + patch.col * 17) % 100;
    if (patch.name.includes("Valley") || patch.name.includes("Bottom")) {
      riskScores[patch.id] = 65 + (base % 35);
    } else if (patch.name.includes("Ridge") || patch.name.includes("North")) {
      riskScores[patch.id] = 15 + (base % 25);
    } else {
      riskScores[patch.id] = base % 60;
    }
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="p-5 border-b border-slate-200">
        <h3 className="font-semibold text-slate-900">Patch Risk Heatmap</h3>
        <p className="text-xs text-slate-500 mt-1">Combined mold risk, moisture stress, and environmental factors</p>
      </div>
      <div className="p-5">
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr)` }}>
          {rows.map((row) =>
            cols.map((col) => {
              const patch = filteredPatches.find((p) => p.row === row && p.col === col);
              if (!patch) return <div key={`${row}-${col}`} className="aspect-square rounded-xl bg-slate-100 border-2 border-dashed border-slate-200" />;
              const risk = riskScores[patch.id] || 0;
              const color = getRiskColor(risk);
              return (
                <div
                  key={`${row}-${col}`}
                  className={`aspect-square rounded-xl ${color} flex flex-col items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform shadow-sm`}
                  title={`${patch.name}: ${getRiskLabel(risk)} (${risk}%)`}
                >
                  <span className="text-xs font-bold leading-tight text-center px-1 line-clamp-2">
                    {patch.name.replace(/R\d-C\d:/, "").replace(/R\d-C\d\s/, "")}
                  </span>
                  <span className="text-lg font-bold">{risk}%</span>
                  <span className="text-xs opacity-80">{getRiskLabel(risk)}</span>
                </div>
              );
            })
          )}
        </div>
        <div className="flex items-center gap-3 mt-4 flex-wrap">
          <span className="text-xs text-slate-500">Risk Level:</span>
          {[
            { label: "Minimal", color: "bg-vine-500" },
            { label: "Low", color: "bg-lime-500" },
            { label: "Moderate", color: "bg-amber-500" },
            { label: "High", color: "bg-orange-500" },
            { label: "Critical", color: "bg-red-500" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-sm ${item.color}`} />
              <span className="text-xs text-slate-500">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
