import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const data = await req.json()

  await prisma.message.create({ data })

  return NextResponse.json({ success: true })
}