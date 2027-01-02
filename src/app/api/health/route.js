import { NextResponse } from "next/server";
import { connectDB, getDBStatus } from "@/lib/db";

// Ensure this route always runs dynamically on the server (never statically cached)
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();

    return NextResponse.json(
      {
        success: true,
        service: "LeadSense Next.js API",
        database: {
          status: getDBStatus(),
        },
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    // Log the detailed error only on the server
    console.error("[GET /api/health] Database connection error:", error.message);

    const isMissingUri = error.message.includes("MONGODB_URI is not defined");

    return NextResponse.json(
      {
        success: false,
        service: "LeadSense Next.js API",
        database: {
          status: getDBStatus(),
        },
        error: isMissingUri
          ? "Database URI is missing. Create .env.local from .env.example and set MONGODB_URI."
          : "Could not connect to MongoDB. Make sure MongoDB is running or your Atlas URI is valid.",
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
