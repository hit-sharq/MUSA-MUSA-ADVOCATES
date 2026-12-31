import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"

export async function GET() {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json({ isAdmin: false, userId: null })
    }

    const adminIds = process.env.ADMIN_USER_IDS?.split(",") || []
    const isAdmin = adminIds.includes(userId)

    return NextResponse.json({ isAdmin, userId })
  } catch (error) {
    return NextResponse.json({ isAdmin: false })
  }
}
