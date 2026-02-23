import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"

// Note: In production, this would query a database.
// For now, return a placeholder status to match the route contract.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: orderId } = await params

  // In a real implementation, look up the order from DB and verify ownership.
  // For now, return a simulated status.
  return NextResponse.json({
    orderId,
    status: "preparing",
    estimatedMinutes: Math.floor(Math.random() * 10) + 3,
    updatedAt: new Date().toISOString(),
  })
}
