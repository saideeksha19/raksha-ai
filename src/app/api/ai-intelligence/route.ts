import { NextRequest, NextResponse } from "next/server";
import { generateAiIntelligenceResponse } from "@/lib/ai-intelligence/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const result = await generateAiIntelligenceResponse(body);
    return NextResponse.json(result.body, { status: result.status });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process the request safely.", code: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
