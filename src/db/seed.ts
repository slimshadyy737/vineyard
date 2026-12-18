import { db } from "./index";
import {
  users,
  vineyards,
  patches,
  sensors,
  readings,
  alerts,
} from "./schema";

const HOURS_AGO = (h: number) =>
  new Date(Date.now() - h * 60 * 60 * 1000);

async function seed() {
  console.log("🌱 Seeding Terroir Monitor database...");

  await db.delete(readings);
  await db.delete(alerts);
  await db.delete(sensors);
  await db.delete(patches);
  await db.delete(vineyards);
  await db.delete(users);

  const [admin] = await db
    .insert(users)
    .values({
      email: "marie@chateau-terroir.com",
      name: "Marie Beaumont",
      role: "admin",
      subscriptionTier: "professional",
      subscriptionExpiry: new Date("2026-12-31"),
    })
    .returning();

  const [vineyard1] = await db
    .insert(vineyards)
    .values({
      name: "Château Terroir — Grand Cru",
      description:
        "Premium Pinot Noir vineyard on limestone slopes with 25-year-old vines. South-east facing aspect at 280m elevation.",
      ownerId: admin.id,
      latitude: 47.6427,
      longitude: 2.6807,
      elevation: 280,
      acreage: 15.5,
      varietal: "Pinot Noir",
      soilType: "Limestone & Clay",
      region: "Burgundy, Côte de Nuits",
    })
    .returning();

  const [vineyard2] = await db
    .insert(vineyards)
    .values({
      name: "Blackwood Grain Estate",
      description:
        "Premium barley and rye estate for small-batch whiskey production. Highland microclimate with granite-rich soil.",
      ownerId: admin.id,
      latitude: 57.4778,
      longitude: -4.2247,
      elevation: 195,
      acreage: 42,
      varietal: "Malt Barley / Rye",
      soilType: "Granite & Peat",
      region: "Highland, Scotland",
    })
    .returning();

  const patchConfigs = [
    { vineyardId: vineyard1.id, row: 1, col: 1, name: "R1-C1: Ridge Top", varietal: "Pinot Noir", age: 25, soilComposition: { clay: 35, limestone: 50, sand: 15 } },
    { vineyardId: vineyard1.id, row: 1, col: 2, name: "R1-C2: Upper Slope", varietal: "Pinot Noir", age: 25, soilComposition: { clay: 40, limestone: 45, sand: 15 } },
    { vineyardId: vineyard1.id, row: 1, col: 3, name: "R1-C3: Mid Slope East", varietal: "Pinot Noir", age: 22, soilComposition: { clay: 45, limestone: 40, sand: 15 } },
    { vineyardId: vineyard1.id, row: 2, col: 1, name: "R2-C1: Ridge North", varietal: "Pinot Noir", age: 25, soilComposition: { clay: 38, limestone: 48, sand: 14 } },
    { vineyardId: vineyard1.id, row: 2, col: 2, name: "R2-C2: Valley Floor", varietal: "Pinot Noir", age: 22, soilComposition: { clay: 55, limestone: 30, sand: 15 } },
    { vineyardId: vineyard1.id, row: 2, col: 3, name: "R2-C3: Mid Slope South", varietal: "Pinot Noir", age: 20, soilComposition: { clay: 50, limestone: 35, sand: 15 } },
    { vineyardId: vineyard1.id, row: 3, col: 1, name: "R3-C1: Lower North", varietal: "Pinot Noir", age: 18, soilComposition: { clay: 60, limestone: 25, sand: 15 } },
    { vineyardId: vineyard1.id, row: 3, col: 2, name: "R3-C2: Bottom Drainage", varietal: "Pinot Noir", age: 18, soilComposition: { clay: 65, limestone: 20, sand: 15 } },
    { vineyardId: vineyard1.id, row: 3, col: 3, name: "R3-C3: Oak Border", varietal: "Pinot Noir", age: 15, soilComposition: { clay: 55, limestone: 28, sand: 17 } },
    { vineyardId: vineyard2.id, row: 1, col: 1, name: "Field A — North Row", varietal: "Malt Barley", age: 1, soilComposition: { peat: 40, granite: 35, sand: 25 } },
    { vineyardId: vineyard2.id, row: 1, col: 2, name: "Field A — Center", varietal: "Malt Barley", age: 1, soilComposition: { peat: 35, granite: 40, sand: 25 } },
    { vineyardId: vineyard2.id, row: 1, col: 3, name: "Field A — South Row", varietal: "Malt Barley", age: 1, soilComposition: { peat: 30, granite: 45, sand: 25 } },
    { vineyardId: vineyard2.id, row: 2, col: 1, name: "Field B — Rye Plot", varietal: "Rye", age: 1, soilComposition: { peat: 45, granite: 30, sand: 25 } },
    { vineyardId: vineyard2.id, row: 2, col: 2, name: "Field B — Malt Barley", varietal: "Malt Barley", age: 1, soilComposition: { peat: 38, granite: 37, sand: 25 } },
    { vineyardId: vineyard2.id, row: 2, col: 3, name: "Field B — Highland Rye", varietal: "Rye", age: 1, soilComposition: { peat: 42, granite: 33, sand: 25 } },
  ];

  const insertedPatches = await db.insert(patches).values(patchConfigs).returning();

  let sensorIdx = 0;
  const sensorConfigs = [];
  for (const patch of insertedPatches) {
    sensorIdx++;
    sensorConfigs.push({
      patchId: patch.id,
      deviceName: `${patch.name} — Soil Node`,
      serialNumber: `SN-TM-${String(sensorIdx).padStart(3, "0")}`,
      type: "soil",
      batteryLevel: 78 + Math.floor(Math.random() * 22),
      solarCharge: 80 + Math.random() * 20,
      status: sensorIdx === 1 ? "offline" : "active",
    });
    sensorIdx++;
    sensorConfigs.push({
      patchId: patch.id,
      deviceName: `${patch.name} — Ambient Node`,
      serialNumber: `SN-TM-${String(sensorIdx).padStart(3, "0")}`,
      type: "ambient",
      batteryLevel: 82 + Math.floor(Math.random() * 18),
      solarCharge: 85 + Math.random() * 15,
      status: "active",
    });
    if (patch.vineyardId === vineyard1.id) {
      sensorIdx++;
      sensorConfigs.push({
        patchId: patch.id,
        deviceName: `${patch.name} — Canopy Node`,
        serialNumber: `SN-TM-${String(sensorIdx).padStart(3, "0")}`,
        type: "canopy",
        batteryLevel: 65 + Math.floor(Math.random() * 35),
        solarCharge: 70 + Math.random() * 30,
        status: patch.name.includes("R1-C2") ? "warning" : "active",
      });
    }
  }

  // Set first soil sensor offline
  if (sensorConfigs[0]) {
    sensorConfigs[0].status = "offline";
    sensorConfigs[0].batteryLevel = 5;
  }

  const insertedSensors = await db.insert(sensors).values(sensorConfigs).returning();

  // Generate 24 hours of readings
  const readingValues: any[] = [];

  for (let hour = 0; hour < 24; hour++) {
    const ts = new Date(Date.now() - hour * 60 * 60 * 1000);

    for (const sensor of insertedSensors) {
      const patch = insertedPatches.find((p) => p.id === sensor.patchId);
      if (!patch) continue;

      const hourOfDay = 23 - hour;
      const isNight = hourOfDay < 6 || hourOfDay > 20;
      const valleyPatch = patch.name.includes("Valley") || patch.name.includes("Bottom");
      const ridgePatch = patch.name.includes("Ridge");

      let temperature = 22 - hourOfDay * 0.3;
      if (valleyPatch) temperature -= 3;
      if (ridgePatch) temperature += 2;
      if (isNight) temperature -= 5;

      let humidity = 55 + (isNight ? 25 : 0) + (valleyPatch ? 15 : 0);
      let soilMoisture = 35 + (valleyPatch ? 20 : 0) + (ridgePatch ? -10 : 0) + Math.sin(hourOfDay * 0.5) * 5;
      let soilTemperature = temperature - 3 + (valleyPatch ? 1 : 0);
      let leafWetness = 0;
      if (isNight && humidity > 70) leafWetness = 40 + Math.random() * 30;
      if (valleyPatch && isNight) leafWetness += 20;
      let canopyHumidity = humidity + 5 + (valleyPatch ? 10 : 0);
      let lightIntensity = isNight ? 0 : Math.max(0, 80000 * Math.sin((hourOfDay - 6) * Math.PI / 12));
      let evapotranspiration = isNight ? 0.01 : Math.max(0, 2.5 * Math.sin((hourOfDay - 6) * Math.PI / 12));
      let ndvi = patch.vineyardId === vineyard1.id ? 0.72 + Math.random() * 0.1 : 0.65 + Math.random() * 0.1;
      let moldRisk = 0;
      if (leafWetness > 50 && humidity > 70) moldRisk = 60 + Math.random() * 35;
      else if (leafWetness > 30) moldRisk = 20 + Math.random() * 20;
      else moldRisk = Math.random() * 10;
      if (valleyPatch && isNight) moldRisk = Math.min(100, moldRisk + 25);

      const base: any = {
        sensorId: sensor.id,
        patchId: sensor.patchId,
        timestamp: ts,
        temperature: Math.round(temperature * 10) / 10,
        humidity: Math.round(humidity * 10) / 10,
        soilPH: patch.vineyardId === vineyard1.id ? 6.8 + Math.random() * 0.5 : 5.5 + Math.random() * 0.5,
        lightIntensity: Math.round(lightIntensity),
        evapotranspiration: Math.round(evapotranspiration * 100) / 100,
        ndvi: Math.round(ndvi * 100) / 100,
        moldRisk: Math.round(moldRisk),
      };

      if (sensor.type === "soil") {
        base.soilMoisture = Math.round(soilMoisture * 10) / 10;
        base.soilTemperature = Math.round(soilTemperature * 10) / 10;
      } else if (sensor.type === "canopy") {
        base.leafWetness = Math.round(leafWetness * 10) / 10;
        base.canopyHumidity = Math.round(canopyHumidity * 10) / 10;
      }

      readingValues.push(base);
    }
  }

  await db.insert(readings).values(readingValues);

  const alertConfigs = [
    {
      vineyardId: vineyard1.id,
      patchId: insertedPatches[4].id,
      type: "mold_risk",
      severity: "critical",
      title: "High Botrytis Risk — Valley Floor (R2-C2)",
      message: "Canopy humidity has exceeded 85% for 4 consecutive hours with leaf wetness at 72%. Combined with soil moisture at 58%, conditions are optimal for Botrytis cinerea infection.",
      recommendation: "Apply targeted copper-based fungicide (0.5 kg/ha) to Row 2, Column 2 only. Avoid blanket spraying — Ridge Top shows <10% risk. Schedule within next 6 hours before dawn humidity drops.",
      aiConfidence: 0.94,
      acknowledged: false,
      createdAt: HOURS_AGO(2),
    },
    {
      vineyardId: vineyard1.id,
      patchId: insertedPatches[7].id,
      type: "irrigation",
      severity: "warning",
      title: "Waterlogging Detected — Bottom Drainage (R3-C2)",
      message: "Soil moisture at 62% volumetric — significantly above the 45% optimal threshold for Pinot Noir veraison stage. Poor drainage causing excess water accumulation.",
      recommendation: "Activate drainage pumps for Zone R3. Delay irrigation for all Row 3 patches for 48 hours. Monitor root zone oxygen levels — prolonged saturation risks root rot.",
      aiConfidence: 0.89,
      acknowledged: false,
      createdAt: HOURS_AGO(4),
    },
    {
      vineyardId: vineyard1.id,
      patchId: insertedPatches[0].id,
      type: "irrigation",
      severity: "info",
      title: "Low Soil Moisture — Ridge Top (R1-C1)",
      message: "Soil moisture dropped to 22% volumetric. Ridge-top position causes faster drainage. Vines may experience mild water stress during critical fruit development.",
      recommendation: "Schedule drip irrigation for R1-C1 and R1-C2 within next 24 hours. Target 25mm application. Other patches remain above optimal thresholds.",
      aiConfidence: 0.91,
      acknowledged: true,
      createdAt: HOURS_AGO(8),
    },
    {
      vineyardId: vineyard1.id,
      patchId: null,
      type: "sensor",
      severity: "warning",
      title: "Sensor Offline — R1-C1 Soil Node",
      message: "LoRaWAN sensor 'R1-C1 — Soil Node' has not reported in 6 hours. Battery level critical at 5%. Solar panel may be obstructed.",
      recommendation: "Dispatch technician to inspect solar panel and battery on sensor SN-TM-001. Backup ambient sensor continues to operate.",
      aiConfidence: 0.97,
      acknowledged: false,
      createdAt: HOURS_AGO(6),
    },
    {
      vineyardId: vineyard1.id,
      patchId: insertedPatches[3].id,
      type: "mold_risk",
      severity: "warning",
      title: "Rising Mold Risk — Ridge North (R2-C1)",
      message: "Leaf wetness increasing to 38% during evening hours. North-facing aspect retains moisture longer. Mold risk projected to reach 45% by 2AM.",
      recommendation: "Monitor closely — may not yet require treatment. If risk exceeds 50%, apply preventive sulfur spray.",
      aiConfidence: 0.78,
      acknowledged: false,
      createdAt: HOURS_AGO(1),
    },
    {
      vineyardId: vineyard2.id,
      patchId: insertedPatches[9].id,
      type: "irrigation",
      severity: "warning",
      title: "Barley Root Zone Dry — Field A North",
      message: "Soil moisture at 18% in the 0-30cm root zone. Critical for current tillering stage. Highland winds increasing evapotranspiration rate to 3.2mm/h.",
      recommendation: "Activate subsurface irrigation for Field A North Row. Target 30mm over 48 hours. Rye plots in Field B show adequate moisture.",
      aiConfidence: 0.86,
      acknowledged: false,
      createdAt: HOURS_AGO(3),
    },
    {
      vineyardId: vineyard2.id,
      patchId: insertedPatches[11].id,
      type: "frost",
      severity: "critical",
      title: "Frost Warning — Field B Rye Plot",
      message: "Temperature dropping to 1.2°C with high peat content insulating surface but not root zone. Radiative cooling expected overnight.",
      recommendation: "Activate frost protection fans for Field B. If available, deploy anti-transpirant spray. Highland microclimate creates 2°C differential.",
      aiConfidence: 0.92,
      acknowledged: false,
      createdAt: HOURS_AGO(1),
    },
    {
      vineyardId: vineyard2.id,
      patchId: insertedPatches[10].id,
      type: "nutrient",
      severity: "info",
      title: "Nitrogen Deficiency Signal — Field B Center",
      message: "NDVI reading of 0.62 is 15% below the field average of 0.73. Spectral analysis suggests nitrogen deficiency rather than water stress.",
      recommendation: "Schedule foliar nitrogen application (5kg/ha urea) for Field B Center plot. Granite-heavy soil may be leaching nitrogen faster.",
      aiConfidence: 0.73,
      acknowledged: true,
      createdAt: HOURS_AGO(12),
    },
  ];

  await db.insert(alerts).values(alertConfigs);

  console.log("✅ Database seeded successfully!");
  console.log(`   📊 ${insertedPatches.length} patches`);
  console.log(`   📡 ${insertedSensors.length} sensors`);
  console.log(`   📈 ${readingValues.length} readings (24h)`);
  console.log(`   🚨 ${alertConfigs.length} alerts`);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
