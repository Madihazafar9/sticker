"use client"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-black text-white px-10 py-4 border-b border-gray-800">
      <div className="flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-wide">
          Sticker<span className="text-gray-400">Shop</span>
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 text-sm">
          <Link href="/" className="hover:text-gray-400">Home</Link>
          <Link href="/about" className="hover:text-gray-400">About</Link>
          <Link href="/contact" className="hover:text-gray-400">Contact</Link>
          <Link href="/auth/login" className="hover:text-gray-400">Login</Link>
          <Link href="/auth/signup" className="hover:text-gray-400">Signup</Link>
          <Link href="/admin/login" className="hover:text-gray-400">Admin</Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="flex flex-col mt-4 gap-4 md:hidden">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/auth/login">Login</Link>
          <Link href="/auth/signup">Signup</Link>
          <Link href="/admin/login">Admin</Link>
        </div>
      )}
    </nav>
  )
}