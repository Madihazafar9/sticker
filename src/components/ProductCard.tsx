export default function ProductCard({ product }: any) {
  return (
    <div className="bg-black text-white p-4 rounded-xl">
      <img src={product.image} className="w-full h-40 object-cover"/>
      <h2>{product.name}</h2>
      <p>${product.price}</p>
    </div>
  )
}