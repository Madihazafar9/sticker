import { prisma } from "@/lib/prisma"
import fs from "fs"
import { NextResponse } from "next/server"
import path from "path"

// DELETE
export async function DELETE(req: Request) {
  const { id, image } = await req.json()

  // delete from DB
  await prisma.product.delete({ where: { id } })

  // delete image
  const filePath = path.join(process.cwd(), "public", image)

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
  }

  return NextResponse.json({ success: true })
}