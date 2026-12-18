CREATE TABLE "alerts" (
	"id" serial PRIMARY KEY,
	"vineyard_id" integer NOT NULL,
	"patch_id" integer,
	"type" varchar(50) NOT NULL,
	"severity" varchar(20) NOT NULL,
	"title" varchar(255) NOT NULL,
	"message" text NOT NULL,
	"recommendation" text,
	"ai_confidence" real DEFAULT 0.85,
	"acknowledged" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"resolved_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "patches" (
	"id" serial PRIMARY KEY,
	"vineyard_id" integer NOT NULL,
	"name" varchar(100) NOT NULL,
	"row_number" integer NOT NULL,
	"col_number" integer NOT NULL,
	"area" real DEFAULT 100,
	"varietal" varchar(100),
	"age_years" integer DEFAULT 5,
	"soil_composition" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "readings" (
	"id" serial PRIMARY KEY,
	"sensor_id" integer NOT NULL,
	"patch_id" integer NOT NULL,
	"timestamp" timestamp DEFAULT now() NOT NULL,
	"temperature" real,
	"humidity" real,
	"soil_moisture" real,
	"soil_temperature" real,
	"soil_ph" real,
	"leaf_wetness" real,
	"canopy_humidity" real,
	"light_intensity" real,
	"evapotranspiration" real,
	"ndvi" real,
	"mold_risk" real
);
--> statement-breakpoint
CREATE TABLE "sensors" (
	"id" serial PRIMARY KEY,
	"patch_id" integer NOT NULL,
	"device_name" varchar(100) NOT NULL,
	"serial_number" varchar(50) NOT NULL UNIQUE,
	"type" varchar(50) NOT NULL,
	"status" varchar(20) DEFAULT 'active' NOT NULL,
	"battery_level" integer DEFAULT 100,
	"last_heartbeat" timestamp DEFAULT now(),
	"solar_charge" real DEFAULT 100,
	"installed_at" timestamp DEFAULT now() NOT NULL,
	"metadata" jsonb
);
--> statement-breakpoint
CREATE TABLE "treatments" (
	"id" serial PRIMARY KEY,
	"vineyard_id" integer NOT NULL,
	"patch_id" integer NOT NULL,
	"type" varchar(100) NOT NULL,
	"substance" varchar(255),
	"dosage" varchar(100),
	"applied_by" varchar(255) NOT NULL,
	"notes" text,
	"applied_at" timestamp DEFAULT now() NOT NULL,
	"alert_id" integer
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY,
	"email" varchar(255) NOT NULL UNIQUE,
	"name" varchar(255) NOT NULL,
	"role" varchar(50) DEFAULT 'admin' NOT NULL,
	"subscription_tier" varchar(50) DEFAULT 'professional' NOT NULL,
	"subscription_expiry" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vineyards" (
	"id" serial PRIMARY KEY,
	"name" varchar(255) NOT NULL,
	"description" text,
	"owner_id" integer NOT NULL,
	"latitude" real NOT NULL,
	"longitude" real NOT NULL,
	"elevation" integer DEFAULT 0,
	"acreage" real DEFAULT 10,
	"varietal" varchar(255) NOT NULL,
	"soil_type" varchar(255) NOT NULL,
	"region" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "patches_grid_idx" ON "patches" ("vineyard_id","row_number","col_number");--> statement-breakpoint
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_vineyard_id_vineyards_id_fkey" FOREIGN KEY ("vineyard_id") REFERENCES "vineyards"("id");--> statement-breakpoint
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_patch_id_patches_id_fkey" FOREIGN KEY ("patch_id") REFERENCES "patches"("id");--> statement-breakpoint
ALTER TABLE "patches" ADD CONSTRAINT "patches_vineyard_id_vineyards_id_fkey" FOREIGN KEY ("vineyard_id") REFERENCES "vineyards"("id");--> statement-breakpoint
ALTER TABLE "readings" ADD CONSTRAINT "readings_sensor_id_sensors_id_fkey" FOREIGN KEY ("sensor_id") REFERENCES "sensors"("id");--> statement-breakpoint
ALTER TABLE "readings" ADD CONSTRAINT "readings_patch_id_patches_id_fkey" FOREIGN KEY ("patch_id") REFERENCES "patches"("id");--> statement-breakpoint
ALTER TABLE "sensors" ADD CONSTRAINT "sensors_patch_id_patches_id_fkey" FOREIGN KEY ("patch_id") REFERENCES "patches"("id");--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_vineyard_id_vineyards_id_fkey" FOREIGN KEY ("vineyard_id") REFERENCES "vineyards"("id");--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_patch_id_patches_id_fkey" FOREIGN KEY ("patch_id") REFERENCES "patches"("id");--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_alert_id_alerts_id_fkey" FOREIGN KEY ("alert_id") REFERENCES "alerts"("id");--> statement-breakpoint
ALTER TABLE "vineyards" ADD CONSTRAINT "vineyards_owner_id_users_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id");