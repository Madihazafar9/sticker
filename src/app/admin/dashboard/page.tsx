import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-2xl mb-6">Admin Dashboard</h1>

      <div className="flex gap-4">
        <Link href="/admin/products" className="bg-white text-black px-4 py-2">
          Manage Products
        </Link>
      </div>
    </div>
  )
}