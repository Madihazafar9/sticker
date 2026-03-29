import { prisma } from "@/lib/prisma"

export default async function Messages() {
  const messages = await prisma.message.findMany()

  return (
    <div className="p-10">
      <h1>Messages</h1>

      {messages.map((m) => (
        <div key={m.id} className="border p-3 mb-2">
          <p>{m.name}</p>
          <p>{m.email}</p>
          <p>{m.message}</p>
        </div>
      ))}
    </div>
  )
}