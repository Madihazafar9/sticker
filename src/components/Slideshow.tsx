"use client"
import { useEffect, useState } from "react"

const images = ["/1.jpg", "/2.jpg", "/3.jpg", "/4.png", "/5.png", "/6.jpg"]

export default function Slideshow() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <img src={images[index]} className="w-full h-100 object-cover" />
  )
}