import { NextRequest, NextResponse } from "next/server"
import { uploadImage } from "@/lib/cloudinary"

// Simple in-memory rate limit: max 10 uploads per IP per 60 seconds
const uploadRateLimit = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = uploadRateLimit.get(ip)
  if (!record || now > record.resetAt) {
    uploadRateLimit.set(ip, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (record.count >= 10) {
    return false
  }
  record.count += 1
  return true
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown"

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many uploads. Please try again later." },
        { status: 429 },
      )
    }

    const formData = await request.formData()
    const file = formData.get("file")

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const imageUrl = await uploadImage(file as File)

    return NextResponse.json({ imageUrl })
  } catch (error) {
    console.error("Error uploading image:", error)
    return NextResponse.json({ error: "Failed to upload image" }, { status: 500 })
  }
}
