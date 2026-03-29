import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcrypt"

// LOGIN
export async function POST(req: Request) {
  const { email, password } = await req.json()

  // Admin check
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    return NextResponse.json({ role: "admin" })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return NextResponse.json({ error: "Wrong password" }, { status: 401 })

  return NextResponse.json({ role: "user" })
}

// SIGNUP
export async function PUT(req: Request) {
  const { email, password } = await req.json()

  const hashed = await bcrypt.hash(password, 10)

  await prisma.user.create({
    data: { email, password: hashed }
  })

  return NextResponse.json({ success: true })
}