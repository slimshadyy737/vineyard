import { NextResponse } from "next/server";
import { db } from "@/db";
import { sensors, patches, vineyards } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const vineyardId = searchParams.get("vineyardId");

    let sensorData;
    if (vineyardId) {
      const patchIds = await db
        .select({ id: patches.id })
        .from(patches)
        .where(eq(patches.vineyardId, parseInt(vineyardId)));
      const patchIdList = patchIds.map((p) => p.id);
      sensorData = await db.select().from(sensors).where(
        and(
          ...patchIdList.map((pid) => eq(sensors.patchId, pid))
        )
      );
    } else {
      sensorData = await db.select().from(sensors);
    }

    return NextResponse.json(sensorData);
  } catch (error) {
    console.error("Sensors fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch sensors" }, { status: 500 });
  }
}
