import { NextResponse } from "next/server";
import { db } from "@/db";
import { alerts } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const vineyardId = searchParams.get("vineyardId");
    const severity = searchParams.get("severity");

    let conditions = [];
    if (vineyardId) conditions.push(eq(alerts.vineyardId, parseInt(vineyardId)));
    if (severity) conditions.push(eq(alerts.severity, severity));

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const alertData = await db
      .select()
      .from(alerts)
      .where(where)
      .orderBy(desc(alerts.createdAt));

    return NextResponse.json(alertData);
  } catch (error) {
    console.error("Alerts fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch alerts" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, acknowledged, resolvedAt } = await request.json();

    const update: any = {};
    if (acknowledged !== undefined) update.acknowledged = acknowledged;
    if (resolvedAt) update.resolvedAt = new Date(resolvedAt);

    await db.update(alerts).set(update).where(eq(alerts.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Alert update error:", error);
    return NextResponse.json({ error: "Failed to update alert" }, { status: 500 });
  }
}
