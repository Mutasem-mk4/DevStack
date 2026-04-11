import { NextResponse } from "next/server"
import { runDiscoveryPipeline, autoApproveTools } from "@/lib/pipeline"

// POST /api/discover — triggers the pipeline manually
export async function POST() {
  console.log("🔄 Triggering tool discovery pipeline...")
  const results = await runDiscoveryPipeline()

  // Try auto-approving high-quality tools
  const autoResults = await autoApproveTools(1000)

  return NextResponse.json({
    success: true,
    pipeline: results,
    autoApprove: autoResults,
    timestamp: new Date().toISOString(),
  })
}

// GET /api/discover — just returns status
export async function GET() {
  return NextResponse.json({
    status: "ready",
    sources: ["producthunt", "hackernews", "github-trending", "devto"],
    lastRun: "never",
  })
}
