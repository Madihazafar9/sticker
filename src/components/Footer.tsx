export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 border-t border-gray-800 mt-10">
      <div className="max-w-6xl mx-auto px-10 py-6 flex flex-col md:flex-row justify-between">

        {/* LEFT */}
        <div>
          <h2 className="text-white font-semibold text-lg">StickerShop</h2>
          <p className="text-sm mt-2">
            Premium stickers for your style ✨
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex gap-6 text-sm mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Support</a>
        </div>

      </div>

      <div className="text-center text-xs pb-4">
        © 2026 StickerShop. All rights reserved.
      </div>
    </footer>
  )
}