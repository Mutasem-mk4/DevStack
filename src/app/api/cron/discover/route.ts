import { NextResponse } from "next/server"
import { runDiscoveryPipeline, autoApproveTools, autoPruneTools } from "@/lib/pipeline"

// This route is meant to be called by Vercel Cron
export async function GET() {
  console.log("⏰ Cron: Running tool discovery pipeline...")
  const results = await runDiscoveryPipeline()
  const autoResults = await autoApproveTools(500)
  const pruneResults = await autoPruneTools()

  return NextResponse.json({
    cron: true,
    pipeline: results,
    autoApprove: autoResults,
    autoPrune: pruneResults,
    timestamp: new Date().toISOString(),
  })
}
