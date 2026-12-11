import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { detectEmailProvider } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const emailProvider = detectEmailProvider();
    return NextResponse.json({
      status: "ok",
      database: "connected",
      emailProvider,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[HEALTH_CHECK_ERROR]", error);
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
