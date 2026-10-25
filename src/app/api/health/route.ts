import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      {
        status: "error",
        message: "Supabase credentials are not configured in environment variables.",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }

  const startTime = performance.now();

  try {
    // Inisialisasi client Supabase langsung untuk query backend ringan
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    });

    // Query sangat ringan (limit 1) ke tabel industries untuk memastikan database aktif
    const { error } = await supabase
      .from("industries")
      .select("id, name")
      .limit(1);

    const latencyMs = Math.round(performance.now() - startTime);

    if (error) {
      return NextResponse.json(
        {
          status: "degraded",
          message: "Database query returned an error. Project might be paused or restoring.",
          error: error.message,
          latencyMs,
          timestamp: new Date().toISOString(),
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      status: "healthy",
      message: "Supabase database is active and responsive.",
      database: "connected",
      latencyMs,
      timestamp: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const latencyMs = Math.round(performance.now() - startTime);
    const errorMessage = err instanceof Error ? err.message : String(err);

    return NextResponse.json(
      {
        status: "error",
        message: "Failed to connect to Supabase. Database may be sleeping/paused.",
        error: errorMessage,
        latencyMs,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
