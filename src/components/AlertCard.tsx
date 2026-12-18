"use client";

import { AlertTriangle, Droplets, Thermometer, Leaf, Zap, Wifi, ShieldAlert } from "lucide-react";
import { Alert } from "@/db/schema";

interface AlertCardProps {
  alert: Alert;
}

const severityStyles = {
  critical: {
    bg: "bg-red-50 border-red-200",
    badge: "bg-red-100 text-red-700",
    icon: "text-red-500",
    dot: "bg-red-500",
  },
  warning: {
    bg: "bg-amber-50 border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    icon: "text-amber-500",
    dot: "bg-amber-500",
  },
  info: {
    bg: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    icon: "text-blue-500",
    dot: "bg-blue-500",
  },
};

const typeIcons: Record<string, { icon: React.ReactNode; label: string }> = {
  mold_risk: { icon: <ShieldAlert className="w-4 h-4" />, label: "Mold Risk" },
  irrigation: { icon: <Droplets className="w-4 h-4" />, label: "Irrigation" },
  frost: { icon: <Thermometer className="w-4 h-4" />, label: "Frost" },
  nutrient: { icon: <Leaf className="w-4 h-4" />, label: "Nutrient" },
  sensor: { icon: <Wifi className="w-4 h-4" />, label: "Sensor" },
};

export default function AlertCard({ alert }: AlertCardProps) {
  const style = severityStyles[alert.severity as keyof typeof severityStyles] || severityStyles.info;
  const typeInfo = typeIcons[alert.type] || { icon: <AlertTriangle className="w-4 h-4" />, label: alert.type };

  const timeAgo = (() => {
    const diff = Date.now() - new Date(alert.createdAt).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  })();

  return (
    <div className={`rounded-xl border p-5 ${style.bg} ${alert.acknowledged ? "opacity-60" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`mt-0.5 ${style.icon}`}>
            {typeInfo.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${style.badge}`}>
                {alert.severity.toUpperCase()}
              </span>
              <span className="text-xs text-slate-500">{typeInfo.label}</span>
              {alert.acknowledged && (
                <span className="text-xs text-slate-400 line-through">Acknowledged</span>
              )}
            </div>
            <h4 className="text-sm font-semibold text-slate-900 mt-1.5">{alert.title}</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{alert.message}</p>
            {alert.recommendation && (
              <div className="mt-3 p-3 bg-white/70 rounded-lg border border-slate-200/50">
                <div className="flex items-center gap-1.5 mb-1">
                  <Zap className="w-3.5 h-3.5 text-terroir-600" />
                  <span className="text-xs font-semibold text-terroir-700">AI Recommendation</span>
                  <span className="text-xs text-slate-400 ml-auto">
                    {(alert.aiConfidence || 0) * 100}% confidence
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{alert.recommendation}</p>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: alert.severity === "critical" ? "#ef4444" : alert.severity === "warning" ? "#f59e0b" : "#3b82f6" }} />
          <span className="text-xs text-slate-400">{timeAgo}</span>
        </div>
      </div>
    </div>
  );
}
