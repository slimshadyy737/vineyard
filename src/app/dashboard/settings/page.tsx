import { Settings as SettingsIcon, CreditCard, Radio, Bell, Globe } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your vineyard configuration and subscription</p>
      </div>

      {/* Subscription */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-terroir-600" />
            <h3 className="font-semibold text-slate-900">Subscription</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="bg-gradient-to-r from-terroir-700 to-terroir-800 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-terroir-200">Current Plan</div>
                <div className="text-2xl font-bold">Professional</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-terroir-200">Monthly Cost</div>
                <div className="text-2xl font-bold">$833/mo</div>
              </div>
            </div>
            <div className="text-sm text-terroir-200">Annual: $10,000/yr • Expires Dec 31, 2026</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Unlimited sensors", "AI predictions", "Historical data", "API access", "Priority support"].map((feat) => (
                <span key={feat} className="px-3 py-1 bg-white/10 rounded-full text-xs">
                  {feat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sensor Configuration */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-slate-600" />
            <h3 className="font-semibold text-slate-900">Sensor Configuration</h3>
          </div>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Reading Interval</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>1 hour</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Data Retention</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option>90 days</option>
                <option>1 year</option>
                <option>Forever</option>
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">LoRaWAN Frequency</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option>868 MHz (EU868)</option>
                <option>915 MHz (US915)</option>
                <option>433 MHz (CN433)</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Gateway Region</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option>Europe</option>
                <option>North America</option>
                <option>Asia Pacific</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Thresholds */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-slate-600" />
            <h3 className="font-semibold text-slate-900">Alert Thresholds</h3>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: "Mold Risk Warning", value: "50%", max: 100 },
            { label: "Soil Moisture Low", value: "25%", max: 100 },
            { label: "Soil Moisture High", value: "55%", max: 100 },
            { label: "Frost Temperature", value: "2°C", max: 100 },
            { label: "Battery Low Alert", value: "20%", max: 100 },
          ].map((threshold) => (
            <div key={threshold.label} className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{threshold.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-900">{threshold.value}</span>
                <button className="text-xs text-terroir-600 hover:text-terroir-700 font-medium">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vineyard Info */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-slate-600" />
            <h3 className="font-semibold text-slate-900">Vineyard Information</h3>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Owner Email</label>
              <input type="email" defaultValue="marie@chateau-terroir.com" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50" readOnly />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Primary Contact</label>
              <input type="text" defaultValue="Marie Beaumont" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50" readOnly />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Timezone</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option>Europe/Paris (CET)</option>
                <option>Europe/London (GMT)</option>
                <option>Europe/Edinburgh (GMT)</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Units</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                <option>Metric (°C, mm, ha)</option>
                <option>Imperial (°F, in, acres)</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button className="px-6 py-2.5 rounded-xl bg-terroir-700 text-white text-sm font-semibold hover:bg-terroir-800 transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
