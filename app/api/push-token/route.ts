import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { token, userId } = await req.json()

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 })
    }

    console.log("Received push token:", { token, userId })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error saving push token:", error)
    return NextResponse.json(
      { error: "Failed to save push token" },
      { status: 500 }
    )
  }
}
