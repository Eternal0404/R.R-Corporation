import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        { error: "Content-Type must be application/json" },
        { status: 400 }
      );
    }
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: "Request body must be an object" }, { status: 400 });
    }
    const { session_id, page_url, referrer, user_agent } = body;

    if (!session_id || !page_url) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const { error } = await supabase.from("visitors").insert({
      session_id,
      page_url,
      referrer: referrer || null,
      user_agent: user_agent || null,
      visited_at: new Date().toISOString(),
    });

    if (error) {
      console.error("Error tracking visitor:", error);
      return NextResponse.json(
        { error: "Failed to track visitor" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in track-visitor:", error);
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}