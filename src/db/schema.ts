import {
  pgTable,
  serial,
  varchar,
  timestamp,
  integer,
  real,
  text,
  boolean,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

// ─── Users ────────────────────────────────────────────────
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).default("admin").notNull(),
  subscriptionTier: varchar("subscription_tier", { length: 50 })
    .default("professional")
    .notNull(),
  subscriptionExpiry: timestamp("subscription_expiry"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Vineyards ────────────────────────────────────────────
export const vineyards = pgTable("vineyards", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  ownerId: integer("owner_id").references(() => users.id).notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  elevation: integer("elevation").default(0),
  acreage: real("acreage").default(10),
  varietal: varchar("varietal", { length: 255 }).notNull(),
  soilType: varchar("soil_type", { length: 255 }).notNull(),
  region: varchar("region", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Patches (10-meter grid zones within a vineyard) ─────
export const patches = pgTable(
  "patches",
  {
    id: serial("id").primaryKey(),
    vineyardId: integer("vineyard_id")
      .references(() => vineyards.id)
      .notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    row: integer("row_number").notNull(),
    col: integer("col_number").notNull(),
    area: real("area").default(100), // m²
    varietal: varchar("varietal", { length: 100 }),
    age: integer("age_years").default(5),
    soilComposition: jsonb("soil_composition"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    gridIdx: index("patches_grid_idx").on(table.vineyardId, table.row, table.col),
  })
);

// ─── Sensors ──────────────────────────────────────────────
export const sensors = pgTable("sensors", {
  id: serial("id").primaryKey(),
  patchId: integer("patch_id")
    .references(() => patches.id)
    .notNull(),
  deviceName: varchar("device_name", { length: 100 }).notNull(),
  serialNumber: varchar("serial_number", { length: 50 }).notNull().unique(),
  type: varchar("type", { length: 50 }).notNull(), // soil, ambient, canopy, leaf
  status: varchar("status", { length: 20 }).default("active").notNull(), // active, warning, offline
  batteryLevel: integer("battery_level").default(100),
  lastHeartbeat: timestamp("last_heartbeat").defaultNow(),
  solarCharge: real("solar_charge").default(100),
  installedAt: timestamp("installed_at").defaultNow().notNull(),
  metadata: jsonb("metadata"),
});

// ─── Readings (time-series data) ─────────────────────────
export const readings = pgTable("readings", {
  id: serial("id").primaryKey(),
  sensorId: integer("sensor_id")
    .references(() => sensors.id)
    .notNull(),
  patchId: integer("patch_id")
    .references(() => patches.id)
    .notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  temperature: real("temperature"), // °C
  humidity: real("humidity"), // %
  soilMoisture: real("soil_moisture"), // % volumetric
  soilTemperature: real("soil_temperature"), // °C
  soilPH: real("soil_ph"),
  leafWetness: real("leaf_wetness"), // %
  canopyHumidity: real("canopy_humidity"), // %
  lightIntensity: real("light_intensity"), // lux
  evapotranspiration: real("evapotranspiration"), // mm/h
  ndvi: real("ndvi"), // vegetation index
  moldRisk: real("mold_risk"), // 0-100
});

// ─── Alerts ───────────────────────────────────────────────
export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  vineyardId: integer("vineyard_id")
    .references(() => vineyards.id)
    .notNull(),
  patchId: integer("patch_id")
    .references(() => patches.id),
  type: varchar("type", { length: 50 }).notNull(), // mold_risk, irrigation, frost, nutrient, sensor
  severity: varchar("severity", { length: 20 }).notNull(), // critical, warning, info
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  recommendation: text("recommendation"),
  aiConfidence: real("ai_confidence").default(0.85), // AI confidence score
  acknowledged: boolean("acknowledged").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  resolvedAt: timestamp("resolved_at"),
});

// ─── Treatment Logs ───────────────────────────────────────
export const treatments = pgTable("treatments", {
  id: serial("id").primaryKey(),
  vineyardId: integer("vineyard_id")
    .references(() => vineyards.id)
    .notNull(),
  patchId: integer("patch_id")
    .references(() => patches.id)
    .notNull(),
  type: varchar("type", { length: 100 }).notNull(), // fungicide, irrigation, pruning, cover_crop
  substance: varchar("substance", { length: 255 }),
  dosage: varchar("dosage", { length: 100 }),
  appliedBy: varchar("applied_by", { length: 255 }).notNull(),
  notes: text("notes"),
  appliedAt: timestamp("applied_at").defaultNow().notNull(),
  alertId: integer("alert_id").references(() => alerts.id),
});

// ─── Types ────────────────────────────────────────────────
export type User = typeof users.$inferSelect;
export type Vineyard = typeof vineyards.$inferSelect;
export type Patch = typeof patches.$inferSelect;
export type Sensor = typeof sensors.$inferSelect;
export type Reading = typeof readings.$inferSelect;
export type Alert = typeof alerts.$inferSelect;
export type Treatment = typeof treatments.$inferSelect;
