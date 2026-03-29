"use client"
import { useState } from "react"

export default function Contact() {
  const [form, setForm] = useState({})

  const send = async () => {
    await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(form)
    })
  }

  return (
    <div>
      <input placeholder="Name"/>
      <input placeholder="Email"/>
      <textarea placeholder="Message"/>
      <button onClick={send}>Send</button>
    </div>
  )
}