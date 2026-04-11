import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

// GET /api/tools?category=AI/ML&limit=20&status=approved
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const limit = parseInt(searchParams.get("limit") || "50")
  const status = searchParams.get("status") || "approved"

  try {
    let tools: any[]

    if (category && category !== "All") {
      tools = await sql`
        SELECT * FROM tools
        WHERE status = ${status} AND category = ${category}
        ORDER BY created_at DESC
        LIMIT ${limit}
      `
    } else {
      tools = await sql`
        SELECT * FROM tools
        WHERE status = ${status}
        ORDER BY created_at DESC
        LIMIT ${limit}
      `
    }

    return NextResponse.json({ tools, count: tools.length })
  } catch (err: any) {
    console.error("API /tools error:", err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
