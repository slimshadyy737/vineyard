🍇 Terroir Monitor — Precision Micro-Climate Platform for Boutique Vineyards & Distilleries
> **AI-Driven 10-Meter Spatial Terroir Intelligence for High-Value Alcohol Farmers**
---
## 🎯 The Niche & Market Opportunity
* **Standard Weather Apps** tell you the temperature in the city 15 miles away.
* **Boutique Vineyards & Grain Farmers** operate on micro-topographies. A hill vineyard with an 18° slope experiences temperature inversions where Row 4 is 4°C warmer than Row 44 in the swale.
* **The Cost of Ignorance**: A single lost vintage from unmonitored powdery mildew or cold air frost drainage can cost a boutique estate **$500,000+**.
* **The Economic Solution**: A $10,000/year subscription to deploy low-cost solar-powered LoRaWAN sensor nodes that pinpoint *exactly* which 10-meter patch needs water or treatment—saving $18,000+ per spray pass in unnecessary chemicals.
---
## 🚀 Key Features
### 1. 🌐 10-Meter Sub-Patch Spatial Heatmap Grid
* **High-Density Spatial Micro-Resolution**: Visualizes row-by-row sub-patches (10m x 10m grid resolution).
* **6 Micro-Climate Data Overlays**:
  1. **Powdery Mildew & Rot Risk Index (%)**: Computed using canopy temperature and sustained leaf wetness hours.
  2. **Topsoil Moisture (10cm)**: Shallow moisture for immediate root absorption.
  3. **Deep Root Moisture (50cm)**: Water table reserves for vine drought resilience.
  4. **Canopy Air Temperature (°C)**: Thermal elevation gradient tracking.
  5. **Leaf Wetness Duration (%)**: Micro-humidity dew tracking.
  6. **Vapor Pressure Deficit (VPD in kPa)**: Stomatal conduct and transpiration stress.
  7. **Radiative Frost Inversion Risk (%)**: Cold air drainage in lower swales.
* **Interactive Patch Inspector**: Inspect individual LoRaWAN node signal (RSSI), solar battery percentage, and dispatch targeted row work orders.
### 2. 🤖 AI Terroir Copilot & Micro-Prescription Engine
* **Micro-Targeted Spray Prescriptions**: Instead of blanket spraying 40 acres, the AI prescribes spraying *only* Rows 32–48, saving 65% in chemical costs and preventing soil compaction.
* **Financial Protection Tracking**: Real-time dollar metrics showing estimated harvest value protected ($320k+) and gallons of chemicals/water saved.
* **Agronomic AI Chat Assistant**: Interactive bot trained on Growing Degree Days (GDD), VPD stomatal closure, Botrytis sporulation curves, and single malt barley wash conversions.
### 3. ⚡ Live Weather & Micro-Climate Event Simulator
* Test system resilience and live telemetry updates by triggering real-time scenarios:
  * ❄️ **Radiative Frost Inversion**: Drops lower swale temperature to -1.8°C.
  * 🍇 **Powdery Mildew Rain Spike**: Humidity > 94% with 96% leaf wetness.
  * ☀️ **Extreme Heat Shock**: Air temp > 36.5°C with VPD > 2.8 kPa.
  * 🌿 **Optimal Terroir Equilibrium**: Resets all 60 spatial grid cells to peak balance.
### 4. 🛰️ LoRaWAN Solar-Powered Sensor Fleet Manager
* Monitor sub-GHz low-power sensor array nodes across all vineyard blocks.
* Track solar battery trickle charging status, signal RSSI (dBm), and DevEUI device provisioning.
### 5. 📋 Precision Field Work Orders
* Dispatch row-specific work orders to viticulturists and field operators (e.g. targeted potassium bicarbonate micro-spray, pulse drip irrigation, or frost fan activation).
### 6. 🍷 Multi-Vintage GDD & Quality Benchmarking
* Compare multi-year Growing Degree Days (GDD), harvest Brix levels, diurnal day/night temperature spreads, and vintage quality scores (0–100 scale).
### 7. 💡 Interactive Financial ROI Calculator
* Interactive model showing how a $10,000/year subscription generates **$180,000+** in net financial value (prevented crop loss + reduced chemical/fuel usage).
---
## 🛠️ Tech Stack & Architecture
* **Framework**: [Next.js 16 (App Router)](https://nextjs.org/) with React 19 & TypeScript
* **Database**: Local PostgreSQL instance via [Drizzle ORM](https://orm.drizzle.team/)
* **Styling**: Tailwind CSS v4 with custom dark mode glassmorphism theme
* **Icons**: [Lucide React](https://lucide.dev/)
* **Data Flow**:
  * LoRaWAN Telemetry Feed ➔ Drizzle ORM PostgreSQL ➔ REST API Handlers ➔ React Spatial Grid Heatmap Component
---
## 🗄️ Database Schema Summary (`src/db/schema.ts`)
| Table Name | Description |
| flex | --- |
| `estates` | Estate profile (type: vineyard/distillery, region, acreage, subscription tier) |
| `blocks` | Vineyard/grain field blocks (crop variety, soil type, grid size, target Brix) |
| `sensor_nodes` | Solar-powered LoRaWAN hardware nodes mapped to 10-meter row grid cells |
| `sensor_readings` | High-frequency telemetry (air temp, humidity, shallow/deep soil moisture, leaf wetness, VPD, solar rad) |
| `ai_alerts` | Micro-climate risk alerts, AI recommendations, loss prevented ($), chemical/water saved |
| `work_orders` | Field treatment tasks dispatched to viticulturists |
| `vintage_logs` | Historical vintage GDD accumulation, harvest Brix, diurnal spreads, and quality scores |
---
## 🔌 API Endpoints (`src/app/api/`)
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/estates` | Fetch all estates with summary risk & online node counts (auto-seeds DB if empty) |
| `GET` | `/api/blocks?estateId=...` | Fetch blocks for an estate |
| `GET` | `/api/terroir-grid?blockId=...` | Fetch 10m spatial grid cells, live telemetry, VPD, and calculated risk indices |
| `GET`/`PATCH` | `/api/alerts` | Retrieve and update active AI micro-climate alerts |
| `POST` | `/api/ai-chat` | Query the AI Terroir Copilot agronomist assistant |
| `POST` | `/api/simulate-telemetry` | Inject live micro-climate scenarios (Frost, Mildew, Heatwave) |
| `POST` | `/api/nodes` | Provision new LoRaWAN solar sensor nodes |
| `GET`/`POST`/`PATCH` | `/api/work-orders` | Create, list, and update field work orders |
| `GET` | `/api/vintage-benchmarks` | Multi-year vintage GDD & Brix benchmarks |
---
## 🚦 Getting Started
### 1. Requirements
* Node.js 18+ & PostgreSQL local instance configured via `.env`:
```bash
DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5432/app_db"
```
### 2. Push Database Schema
```bash
npx drizzle-kit push
```
### 3. Run Development Server
```bash
npm run dev
```
### 4. Build for Production
```bash
npm run build
npm run start
```
---
## 📄 License
Designed for boutique wineries, precision vineyards, and artisanal whiskey grain growers.
