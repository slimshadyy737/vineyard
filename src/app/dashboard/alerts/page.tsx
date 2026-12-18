import { db } from "@/db";
import { alerts } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import AlertCard from "@/components/AlertCard";
import { Bell, Filter, CheckCircle } from "lucide-react";

async function getAlerts(severity?: string) {
  if (severity) {
    return db.select().from(alerts).where(eq(alerts.severity, severity)).orderBy(desc(alerts.createdAt));
  }
  return db.select().from(alerts).orderBy(desc(alerts.createdAt));
}

export const dynamic = "force-dynamic";

export default async function AlertsPage({ searchParams }: { searchParams: Promise<{ severity?: string }> }) {
  const { severity } = await searchParams;
  const alertsData = await getAlerts(severity);

  const criticalCount = alertsData.filter((a) => a.severity === "critical").length;
  const warningCount = alertsData.filter((a) => a.severity === "warning").length;
  const infoCount = alertsData.filter((a) => a.severity === "info").length;

  const filters = [
    { label: "All", severity: undefined },
    { label: "Critical", severity: "critical" },
    { label: "Warning", severity: "warning" },
    { label: "Info", severity: "info" },
  ] as const;

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Alert Center</h1>
          <p className="text-sm text-slate-500 mt-1">AI-generated recommendations and sensor alerts</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${criticalCount > 0 ? "bg-red-500 animate-pulse" : "bg-vine-500"}`} />
          <span className="text-sm text-slate-600 font-medium">{criticalCount} critical alerts</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-red-50 rounded-xl p-4 border border-red-100">
          <div className="text-2xl font-bold text-red-700">{criticalCount}</div>
          <div className="text-xs text-red-600">Critical</div>
        </div>
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
          <div className="text-2xl font-bold text-amber-700">{warningCount}</div>
          <div className="text-xs text-amber-600">Warning</div>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="text-2xl font-bold text-blue-700">{infoCount}</div>
          <div className="text-xs text-blue-600">Informational</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
        {filters.map((filter) => (
          <a
            key={filter.label}
            href={`/dashboard/alerts${filter.severity ? `?severity=${filter.severity}` : ""}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              (severity || "") === (filter.severity || "")
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
            }`}
          >
            {filter.label}
          </a>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alertsData.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <CheckCircle className="w-12 h-12 text-vine-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900">All Clear</h3>
            <p className="text-sm text-slate-500 mt-1">No alerts to display. Your vineyard is in great shape! 🎉</p>
          </div>
        )}
        {alertsData.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>
    </div>
  );
}
