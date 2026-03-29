"use client"
import { useState } from "react"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const login = async () => {
    await fetch("/api/auth", {
      method: "POST",
      body: JSON.stringify({ email, password })
    })
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Login</h1>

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

      <button onClick={login} className="bg-white text-black px-4 py-2">
        Login
      </button>
    </div>
  )
}