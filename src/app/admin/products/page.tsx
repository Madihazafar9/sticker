"use client"
import { useState } from "react"

export default function ProductsAdmin() {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [file, setFile] = useState<any>(null)

  const addProduct = async () => {
    // upload image
    const formData = new FormData()
    formData.append("file", file)

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: formData
    })

    const { path } = await uploadRes.json()

    // save product
    await fetch("/api/products", {
      method: "POST",
      body: JSON.stringify({
        name,
        price: Number(price),
        image: path
      })
    })
  }

  return (
    <div className="p-10">
      <h1>Add Product</h1>

      <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <input placeholder="Price" onChange={(e)=>setPrice(e.target.value)} />
      <input type="file" onChange={(e)=>setFile(e.target.files?.[0])} />

      <button onClick={addProduct}>Add</button>
    </div>
  )
}