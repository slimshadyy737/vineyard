import Link from "next/link";
import {
  Droplets,
  Thermometer,
  Leaf,
  Wifi,
  Shield,
  TrendingUp,
  Sun,
  ChevronRight,
  BarChart3,
  Map,
  Bell,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terroir-600 to-terroir-800 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900 tracking-tight">Terroir Monitor</span>
              <span className="text-xs text-slate-500 ml-2">Micro-Climate Intelligence</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Dashboard
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-terroir-700 to-terroir-800 text-white text-sm font-semibold shadow-lg shadow-terroir-800/20 hover:shadow-terroir-800/30 transition-all"
            >
              Launch Monitor
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vine-100 text-vine-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-vine-500 animate-pulse" />
                LoRaWAN Sensor Network Active
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
                Know Your
                <span className="bg-gradient-to-r from-terroir-600 to-terroir-800 bg-clip-text text-transparent"> Terroir</span>
                <br />
                Down to 10 Meters
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
                Standard weather apps tell you what's happening in the city. Your vineyard on the hill needs to know soil moisture and humidity in Row 4 vs. Row 40 — to prevent mold without over-spraying.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-terroir-700 to-terroir-800 text-white font-semibold text-lg shadow-xl shadow-terroir-800/25 hover:shadow-terroir-800/40 transition-all hover:-translate-y-0.5"
                >
                  Open Dashboard
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <div className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl border-2 border-slate-200 text-slate-600 font-medium">
                  $10,000/yr — Save $500K+ Harvests
                </div>
              </div>
            </div>

            {/* Hero Visual — Dashboard Preview */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-terroir-200 via-vine-200 to-terroir-200 rounded-3xl opacity-30 blur-2xl" />
              <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-900 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-slate-400 ml-2">terroir-monitor.app/dashboard</span>
                </div>
                <div className="p-6 space-y-4">
                  {/* Mock heatmap */}
                  <div className="grid grid-cols-3 gap-2">
                    {Array.from({ length: 9 }).map((_, i) => {
                      const colors = [
                        "bg-vine-500", "bg-vine-400", "bg-vine-300",
                        "bg-warning-500", "bg-vine-400", "bg-vine-500",
                        "bg-critical-500", "bg-warning-500", "bg-vine-300",
                      ];
                      return (
                        <div key={i} className={`${colors[i]} rounded-lg h-16 flex items-center justify-center text-white text-xs font-medium`}>
                          {i + 1}
                        </div>
                      );
                    })}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">R2-C2 Mold Risk</span>
                      <span className="text-critical-600 font-semibold">78%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-critical-500 h-2 rounded-full" style={{ width: "78%" }} />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">R1-C1 Soil Moisture</span>
                      <span className="text-warning-600 font-semibold">22%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-warning-500 h-2 rounded-full" style={{ width: "22%" }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-vine-500" /> Active: 26/27 sensors
                    <span className="w-2 h-2 rounded-full bg-critical-500 ml-2" /> 1 offline
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10m", label: "Spatial Resolution" },
            { value: "27", label: "LoRaWAN Sensors" },
            { value: "94%", label: "AI Accuracy" },
            { value: "$500K", label: "Avg Harvest Saved" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-terroir-700">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Precision Intelligence, Not Guesswork</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Every patch of your vineyard or field has its own microclimate. Our solar-powered LoRaWAN sensor network gives you the data to act — not react.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Droplets className="w-6 h-6" />,
                title: "Soil Moisture Mapping",
                desc: "10-meter volumetric water content readings every 15 minutes. Know exactly which patches need irrigation — down to the row.",
                color: "bg-blue-100 text-blue-600",
              },
              {
                icon: <Thermometer className="w-6 h-6" />,
                title: "Canopy Climate Monitor",
                desc: "Leaf wetness, canopy humidity, and temperature profiles that predict Botrytis and Powdery Mildew before they appear.",
                color: "bg-orange-100 text-orange-600",
              },
              {
                icon: <Leaf className="w-6 h-6" />,
                title: "NDVI Health Index",
                desc: "Spectral analysis of vegetation health. Identify nitrogen deficiency, water stress, or disease spread across individual patches.",
                color: "bg-vine-100 text-vine-600",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Targeted Treatment",
                desc: "AI-driven recommendations tell you exactly which rows to spray, water, or prune. Reduce chemical use by up to 60%.",
                color: "bg-purple-100 text-purple-600",
              },
              {
                icon: <Wifi className="w-6 h-6" />,
                title: "LoRaWAN + Solar",
                desc: "No wiring, no grid power needed. Solar panels charge every node. LoRaWAN reaches 5+ km through terrain.",
                color: "bg-cyan-100 text-cyan-600",
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Yield Prediction",
                desc: "24-hour rolling forecasts based on accumulated stress data, evapotranspiration, and historical growing degree days.",
                color: "bg-terroir-100 text-terroir-600",
              },
            ].map((feature) => (
              <div key={feature.title} className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-5`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Built for Boutique Luxury</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
              Ag-Tech usually caters to massive corn and soy farms. We serve the $500k harvests.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vineyard */}
            <div className="bg-slate-800/50 rounded-2xl p-10 border border-slate-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-terroir-700 flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Boutique Vineyards</h3>
                  <p className="text-slate-400">Pinot Noir • Chardonnay • Cabernet</p>
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  "Prevent Botrytis in valley floor patches before it reaches canopy",
                  "Irrigate only drought-stressed ridge-top rows, save 40% water",
                  "Track micro-frost differentials across 280m slope elevation",
                  "Reduce blanket fungicide application by 60%+ with targeted spraying",
                  "Document terroir data for Appellation d'Origine certifications",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-vine-700 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-3 h-3 text-white" />
                    </span>
                    <span className="text-slate-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Distillery */}
            <div className="bg-slate-800/50 rounded-2xl p-10 border border-slate-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-soil-700 flex items-center justify-center">
                  <Sun className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Whiskey Grain Estates</h3>
                  <p className="text-slate-400">Malt Barley • Rye • Highland Estates</p>
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  "Monitor barley root zone moisture during critical tillering",
                  "Frost alerts for peat-heavy vs granite-rich soil differentials",
                  "NDVI-based nitrogen deficiency detection across fields",
                  "Evapotranspiration tracking for Highland wind exposure zones",
                  "Grain quality traceability from field to distillery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 rounded-full bg-soil-600 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-3 h-3 text-white" />
                    </span>
                    <span className="text-slate-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            One Lost Harvest Costs More Than 5 Years of Monitoring
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            A single Botrytis outbreak can wipe out $500,000+ from a boutique vineyard. Terroir Monitor pays for itself the first season.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-gradient-to-r from-terroir-700 to-terroir-800 text-white font-bold text-lg shadow-2xl shadow-terroir-800/25 hover:shadow-terroir-800/40 transition-all hover:-translate-y-0.5"
            >
              View Live Dashboard
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            27 sensors • 15 patches • Real-time LoRaWAN • AI-powered insights
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-terroir-700 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900">Terroir Monitor</span>
          </div>
          <p className="text-sm text-slate-500">© 2026 Terroir Monitor. Precision Micro-Climate Intelligence.</p>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-vine-500" /> System Online
            </span>
            <span>LoRaWAN v1.0.4</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
