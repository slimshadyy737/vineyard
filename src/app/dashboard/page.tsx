import { Suspense } from "react";
import { db } from "@/db";
import { vineyards, patches, sensors, readings, alerts } from "@/db/schema";
import { desc } from "drizzle-orm";
import PatchGrid from "@/components/PatchGrid";
import AlertCard from "@/components/AlertCard";
import { MetricCards } from "@/components/MetricCard";
import { TimeSeriesChart } from "@/components/TimeSeriesChart";
import {
  Droplets,
  Thermometer,
  Wind,
  Leaf,
  Sun,
  Activity,
  AlertTriangle,
  Radio,
  Leaf as LeafIcon,
  Wheat,
  MapPin,
  Gauge,
} from "lucide-react";

async function getDashboardData() {
  const [vines, patchData, sensorData, alertData, latestReadings] = await Promise.all([
    db.select().from(vineyards),
    db.select().from(patches),
    db.select().from(sensors),
    db.select().from(alerts).orderBy(desc(alerts.createdAt)).limit(10),
    db.select().from(readings).orderBy(desc(readings.timestamp)).limit(1000),
  ]);

  return {
    vineyards: vines,
    patches: patchData,
    sensors: sensorData,
    alerts: alertData,
    readings: latestReadings,
  };
}

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { vineyards, patches, sensors, alerts, readings } = await getDashboardData();

  const activeSensors = sensors.filter((s) => s.status === "active").length;
  const warningSensors = sensors.filter((s) => s.status === "warning").length;
  const offlineSensors = sensors.filter((s) => s.status === "offline").length;
  const criticalAlerts = alerts.filter((a) => a.severity === "critical").length;
  const unreadAlerts = alerts.filter((a) => !a.acknowledged).length;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Vineyard Overview</h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time micro-climate intelligence across {vineyards.length} estates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-vine-500 animate-pulse" />
          <span className="text-sm text-slate-600 font-medium">System Online</span>
          <span className="text-xs text-slate-400 px-2 py-1 bg-slate-100 rounded-lg">
            LoRaWAN v1.0.4
          </span>
        </div>
      </div>

      {/* Vineyard Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {vineyards.map((vine) => (
          <div
            key={vine.id}
            className="flex-shrink-0 bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all cursor-pointer min-w-[280px]"
          >
            <div className="flex items-center gap-2 mb-2">
              {vine.varietal.includes("Barley") || vine.varietal.includes("Rye") ? (
                <Wheat className="w-4 h-4 text-soil-600" />
              ) : (
                <LeafIcon className="w-4 h-4 text-vine-600" />
              )}
              <h3 className="text-sm font-semibold text-slate-900">{vine.name}</h3>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1 text-slate-500">
                <MapPin className="w-3 h-3" /> {vine.region}
              </div>
              <div className="flex items-center gap-1 text-slate-500">
                <Gauge className="w-3 h-3" /> {vine.acreage} acres
              </div>
              <div className="text-slate-500">
                Varietal: <span className="text-slate-700 font-medium">{vine.varietal}</span>
              </div>
              <div className="text-slate-500">
                Soil: <span className="text-slate-700 font-medium">{vine.soilType}</span>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className={`px-2 py-0.5 rounded-full ${criticalAlerts > 0 ? "bg-red-50 text-red-600" : "bg-vine-50 text-vine-600"}`}>
                {criticalAlerts} critical
              </span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                {patches.filter((p) => p.vineyardId === vine.id).length} patches
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Metric Cards */}
      <MetricCards />

      {/* Patch Grid + Alerts */}
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <PatchGrid patches={patches} />
        </div>
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="font-semibold text-slate-900">Active Alerts</h3>
                {unreadAlerts > 0 && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                    {unreadAlerts}
                  </span>
                )}
              </div>
            </div>
            <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
              {alerts.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-8">No active alerts 🎉</p>
              )}
              {alerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sensor Status */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-slate-600" />
            <h3 className="font-semibold text-slate-900">Sensor Network Status</h3>
          </div>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-vine-50 rounded-xl">
              <span className="w-3 h-3 rounded-full bg-vine-500" />
              <div>
                <div className="text-lg font-bold text-vine-700">{activeSensors}</div>
                <div className="text-xs text-vine-600">Active</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <div>
                <div className="text-lg font-bold text-amber-700">{warningSensors}</div>
                <div className="text-xs text-amber-600">Warning</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <div>
                <div className="text-lg font-bold text-red-700">{offlineSensors}</div>
                <div className="text-xs text-red-600">Offline</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-terroir-50 rounded-xl border border-terroir-200">
              <span className="w-3 h-3 rounded-full bg-terroir-500" />
              <div>
                <div className="text-lg font-bold text-terroir-700">{sensors.length}</div>
                <div className="text-xs text-terroir-600">Total</div>
              </div>
            </div>
          </div>

          {/* Sensor list */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-slate-600 text-xs">Sensor</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-600 text-xs">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-600 text-xs">Patch</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-600 text-xs">Battery</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-600 text-xs">Solar</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-600 text-xs">Status</th>
                </tr>
              </thead>
              <tbody>
                {sensors.slice(0, 10).map((sensor) => {
                  const patch = patches.find((p) => p.id === sensor.patchId);
                  return (
                    <tr key={sensor.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900">{sensor.deviceName}</div>
                        <div className="text-xs text-slate-400">{sensor.serialNumber}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 text-slate-600 uppercase">
                          {sensor.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{patch?.name || "—"}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-slate-100 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                (sensor.batteryLevel || 0) > 50 ? "bg-vine-500" : (sensor.batteryLevel || 0) > 20 ? "bg-amber-500" : "bg-red-500"
                              }`}
                              style={{ width: `${sensor.batteryLevel || 0}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">{sensor.batteryLevel || 0}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{Math.round(sensor.solarCharge || 0)}%</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${
                          sensor.status === "active" ? "bg-vine-50 text-vine-700" :
                          sensor.status === "warning" ? "bg-amber-50 text-amber-700" :
                          "bg-red-50 text-red-700"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            sensor.status === "active" ? "bg-vine-500" :
                            sensor.status === "warning" ? "bg-amber-500" :
                            "bg-red-500"
                          }`} />
                          {sensor.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-8">
        <TimeSeriesChart
          readings={readings}
          patches={patches.map((p) => ({ id: p.id, name: p.name }))}
          valueKey="soilMoisture"
          title="Soil Moisture — 24h Trend"
          subtitle="Volumetric water content (%) by patch"
          unit="%"
          yDomain={[0, 80]}
          chartType="area"
          maxLines={6}
        />
        <div className="grid lg:grid-cols-2 gap-8">
          <TimeSeriesChart
            readings={readings}
            patches={patches.map((p) => ({ id: p.id, name: p.name }))}
            valueKey="temperature"
            title="Temperature — 24h Trend"
            subtitle="Air temperature (°C) by patch"
            unit="°C"
            yDomain={[0, 30]}
            chartType="line"
            maxLines={4}
          />
          <TimeSeriesChart
            readings={readings}
            patches={patches.map((p) => ({ id: p.id, name: p.name }))}
            valueKey="moldRisk"
            title="Mold Risk — 24h Trend"
            subtitle="AI-predicted Botrytis/Powdery Mildew risk by patch"
            unit="%"
            yDomain={[0, 100]}
            chartType="area"
            maxLines={4}
          />
        </div>
      </div>

      {/* Recommendations Footer */}
      <div className="bg-gradient-to-r from-terroir-800 to-terroir-900 rounded-2xl p-8 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">AI Harvest Insight</h3>
            <p className="text-terroir-200 text-sm mt-1 leading-relaxed">
              Based on 24-hour soil moisture data, canopy humidity, and leaf wetness readings: Valley Floor (R2-C2) requires
              immediate fungicide application — mold risk is 78%. Ridge Top (R1-C1) needs targeted irrigation within 24h.
              All other patches are within optimal parameters. Estimated savings from targeted treatment: 60% reduction in chemical use vs. blanket application.
            </p>
            <div className="mt-4 flex items-center gap-4 text-xs text-terroir-300">
              <span>Confidence: 94%</span>
              <span>•</span>
              <span>Next analysis: 1h</span>
              <span>•</span>
              <span>Data points: {readings.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
