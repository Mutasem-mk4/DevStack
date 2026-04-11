import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

// GET /api/admin/tools — get pending tools
export async function GET() {
  try {
    const tools = await sql`
      SELECT * FROM tools WHERE status = 'pending' ORDER BY created_at DESC
    `
    return NextResponse.json({ tools, count: tools.length })
  } catch (err: any) {
    console.error("API admin/tools GET error:", err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST /api/admin/tools — approve or reject
export async function POST(request: Request) {
  try {
    const { action, ids } = await request.json()

    if (!action || !ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { error: "Missing action or ids" },
        { status: 400 }
      )
    }

    if (!["approve", "reject"].includes(action)) {
      return NextResponse.json(
        { error: "Invalid action. Use 'approve' or 'reject'" },
        { status: 400 }
      )
    }

    const newStatus = action === "approve" ? "approved" : "rejected"

    // postgres.js supports .in() helper
    const result = await sql`
      UPDATE tools SET status = ${newStatus}, updated_at = NOW()
      WHERE id = ANY(${ids}::uuid[])
    `

    return NextResponse.json({
      success: true,
      action,
      count: result.count,
    })
  } catch (err: any) {
    console.error("API admin/tools POST error:", err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
