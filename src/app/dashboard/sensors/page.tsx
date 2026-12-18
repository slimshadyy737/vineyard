import { db } from "@/db";
import { sensors, patches } from "@/db/schema";
import { Radio, Battery, Sun, Wifi, WifiOff, AlertTriangle } from "lucide-react";

async function getSensors() {
  const [sensorData, patchData] = await Promise.all([
    db.select().from(sensors),
    db.select().from(patches),
  ]);
  return { sensors: sensorData, patches: patchData };
}

export const dynamic = "force-dynamic";

export default async function SensorsPage() {
  const { sensors: sensorsData, patches: patchesData } = await getSensors();

  const activeSensors = sensorsData.filter((s) => s.status === "active").length;
  const warningSensors = sensorsData.filter((s) => s.status === "warning").length;
  const offlineSensors = sensorsData.filter((s) => s.status === "offline").length;
  const avgBattery = Math.round(sensorsData.reduce((sum, s) => sum + (s.batteryLevel || 0), 0) / sensorsData.length);
  const avgSolar = Math.round(sensorsData.reduce((sum, s) => sum + (s.solarCharge || 0), 0) / sensorsData.length);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Sensor Network</h1>
        <p className="text-sm text-slate-500 mt-1">
          {sensorsData.length} LoRaWAN solar-powered sensors monitoring micro-climate data
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="w-4 h-4 text-vine-500" />
            <span className="text-xs text-slate-500">Active</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{activeSensors}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-slate-500">Warning</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{warningSensors}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <WifiOff className="w-4 h-4 text-red-500" />
            <span className="text-xs text-slate-500">Offline</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{offlineSensors}</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Battery className="w-4 h-4 text-terroir-500" />
            <span className="text-xs text-slate-500">Avg Battery</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{avgBattery}%</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Sun className="w-4 h-4 text-yellow-500" />
            <span className="text-xs text-slate-500">Avg Solar</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{avgSolar}%</div>
        </div>
      </div>

      {/* Sensor Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sensorsData.map((sensor) => {
          const patch = patchesData.find((p) => p.id === sensor.patchId);
          const batteryLevel = sensor.batteryLevel || 0;
          const solarCharge = sensor.solarCharge || 0;

          return (
            <div
              key={sensor.id}
              className={`bg-white rounded-xl p-5 border transition-all hover:shadow-lg ${
                sensor.status === "offline" ? "border-red-200 bg-red-50/30" :
                sensor.status === "warning" ? "border-amber-200 bg-amber-50/30" :
                "border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    sensor.type === "soil" ? "bg-soil-100 text-soil-600" :
                    sensor.type === "ambient" ? "bg-blue-100 text-blue-600" :
                    "bg-vine-100 text-vine-600"
                  }`}>
                    <Radio className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">{sensor.deviceName}</h4>
                    <span className="text-xs text-slate-400">{sensor.serialNumber}</span>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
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
              </div>

              <div className="text-xs text-slate-500 mb-3">
                <span className="font-medium text-slate-600">Patch:</span> {patch?.name || "Unknown"}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <Battery className="w-3 h-3" /> Battery
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        batteryLevel > 50 ? "bg-vine-500" : batteryLevel > 20 ? "bg-amber-500" : "bg-red-500"
                      }`}
                      style={{ width: `${batteryLevel}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 mt-0.5">{batteryLevel}%</span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <Sun className="w-3 h-3" /> Solar
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{ width: `${solarCharge}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 mt-0.5">{Math.round(solarCharge)}%</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>
                  Type: <span className="font-medium text-slate-600 uppercase">{sensor.type}</span>
                </span>
                <span>Last: {sensor.lastHeartbeat ? new Date(sensor.lastHeartbeat).toLocaleDateString() : "—"}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
