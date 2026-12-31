import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"

export async function GET() {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json({ isAdmin: false, userId: null })
    }

    const adminIds = (process.env.ADMIN_USER_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean)
    const isAdmin = adminIds.includes(userId)

    return NextResponse.json({ isAdmin, userId, hasAdminEnv: adminIds.length > 0 })
  } catch (error) {
    console.error("[admin/check] error:", error)
    return NextResponse.json({
      isAdmin: false,
      userId: null,
      hasAdminEnv: false,
      error: error instanceof Error ? error.message : String(error),
    })
  }
}
