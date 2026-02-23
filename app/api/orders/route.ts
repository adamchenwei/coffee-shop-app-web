import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { z } from "zod"

const orderItemSchema = z.object({
  menuItemId: z.string(),
  name: z.string(),
  size: z.enum(["small", "medium", "large"]),
  milk: z.enum(["whole", "oat", "almond", "soy", "coconut", "none"]),
  extras: z.array(
    z.enum(["extra-shot", "vanilla", "caramel", "hazelnut", "whipped-cream", "chocolate"])
  ),
  quantity: z.number().int().min(1).max(20),
  price: z.number().min(0),
})

const orderSchema = z.object({
  items: z.array(orderItemSchema).min(1),
  total: z.number().min(0),
})

// In-memory store for demo purposes. Replace with a database in production.
const orders = new Map<
  string,
  {
    id: string
    userId: string
    items: z.infer<typeof orderItemSchema>[]
    total: number
    status: "received" | "preparing" | "ready"
    createdAt: string
  }
>()

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json()
  const parsed = orderSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid order data", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const orderId = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

  const order = {
    id: orderId,
    userId,
    items: parsed.data.items,
    total: parsed.data.total,
    status: "received" as const,
    createdAt: new Date().toISOString(),
  }

  orders.set(orderId, order)

  return NextResponse.json({
    orderId: order.id,
    status: order.status,
    estimatedMinutes: 5 + Math.floor(Math.random() * 10),
    createdAt: order.createdAt,
  })
}

// Allow RN app to list user orders
export async function GET() {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const userOrders = Array.from(orders.values())
    .filter((o) => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return NextResponse.json({ orders: userOrders })
}
