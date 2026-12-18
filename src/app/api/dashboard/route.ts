import { NextResponse } from "next/server";
import { db } from "@/db";
import { vineyards, patches, sensors, readings, alerts } from "@/db/schema";
import { eq, desc, and, gte, sql, inArray } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const vineyardId = searchParams.get("vineyardId");
    const hours = parseInt(searchParams.get("hours") || "24");

    const patchWhere = vineyardId ? eq(patches.vineyardId, parseInt(vineyardId)) : undefined;

    const [vines, patchData, sensorData, alertData] = await Promise.all([
      db.select().from(vineyards),
      patchWhere ? db.select({ id: patches.id, name: patches.name, row: patches.row, col: patches.col, vineyardId: patches.vineyardId, varietal: patches.varietal, area: patches.area }).from(patches).where(patchWhere) : db.select({ id: patches.id, name: patches.name, row: patches.row, col: patches.col, vineyardId: patches.vineyardId, varietal: patches.varietal, area: patches.area }).from(patches),
      db.select().from(sensors),
      db.select().from(alerts).orderBy(desc(alerts.createdAt)).limit(20),
    ]);

    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);

    const patchIds = patchData.map((p) => p.id);
    const patchFilter = patchIds.length > 0 ? inArray(readings.patchId, patchIds) : undefined;
    const timeFilter = gte(readings.timestamp, cutoff);

    const seriesConditions = patchFilter ? and(patchFilter, timeFilter) : timeFilter;

    const latestReadings = await db
      .select()
      .from(readings)
      .where(seriesConditions)
      .orderBy(desc(readings.timestamp))
      .limit(500);

    const seriesReadings = await db
      .select()
      .from(readings)
      .where(seriesConditions)
      .orderBy(readings.timestamp);

    return NextResponse.json({
      vineyards: vines,
      patches: patchData,
      sensors: sensorData,
      alerts: alertData,
      latestReadings,
      seriesReadings,
    });
  } catch (error) {
    console.error("Dashboard data fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 });
  }
}
