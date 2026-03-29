"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleSignup = async () => {
    const res = await fetch("/api/auth", {
      method: "PUT",
      body: JSON.stringify({ email, password })
    })

    if (res.ok) router.push("/auth/login")
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Signup</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        className="block mb-3 p-2 text-black"
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        className="block mb-3 p-2 text-black"
      />

      <button onClick={handleSignup} className="bg-white text-black px-4 py-2">
        Signup
      </button>
    </div>
  )
}