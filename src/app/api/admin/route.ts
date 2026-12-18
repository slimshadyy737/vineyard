import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { action } = await request.json();

    if (action === "seed") {
      const seedModule = await import("@/db/seed");
      // The seed function runs automatically when imported
      return NextResponse.json({ success: true, message: "Seed module executed" });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    console.error("Admin action error:", error);
    return NextResponse.json({ error: "Failed to execute action" }, { status: 500 });
  }
}
