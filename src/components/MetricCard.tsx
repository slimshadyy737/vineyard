"use client";

import { Droplets, Thermometer, Leaf, Sun, Activity, Wind } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  unit: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "stable";
  color: string;
}

export default function MetricCard({ title, value, unit, subtitle, icon, trend, color }: MetricCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-300 transition-all hover:shadow-lg">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            trend === "up" ? "bg-red-50 text-red-600" :
            trend === "down" ? "bg-vine-50 text-vine-600" :
            "bg-slate-100 text-slate-500"
          }`}>
            {trend === "up" ? "↑ Rising" : trend === "down" ? "↓ Dropping" : "— Stable"}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        <span className="text-sm text-slate-500">{unit}</span>
      </div>
      <div className="mt-1">
        <span className="text-xs font-medium text-slate-700">{title}</span>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

export function MetricCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <MetricCard title="Avg Soil Moisture" value="38" unit="%" icon={<Droplets className="w-5 h-5 text-blue-600" />} color="bg-blue-100" trend="down" />
      <MetricCard title="Air Temp" value="18.5" unit="°C" icon={<Thermometer className="w-5 h-5 text-orange-600" />} color="bg-orange-100" trend="down" />
      <MetricCard title="Avg Humidity" value="67" unit="%" icon={<Wind className="w-5 h-5 text-cyan-600" />} color="bg-cyan-100" />
      <MetricCard title="Avg NDVI" value="0.72" unit="" icon={<Leaf className="w-5 h-5 text-vine-600" />} color="bg-vine-100" trend="stable" />
      <MetricCard title="Light Intensity" value="42k" unit="lux" icon={<Sun className="w-5 h-5 text-yellow-600" />} color="bg-yellow-100" />
      <MetricCard title="Active Sensors" value="26" unit="/27" icon={<Activity className="w-5 h-5 text-terroir-600" />} color="bg-terroir-100" />
    </div>
  );
}
