import React from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'

export default function Navbar() {
  const items = useCartStore(s => s.items)
  const count = items.reduce((a, i) => a + i.qty, 0)
  return (
    <nav className="fixed top-0 w-full z-50 glass px-8 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-black tracking-widest text-[#1A1A2E]">
        FORGE3D<span className="text-purple-500">.</span>
      </Link>
      <div className="flex gap-8 text-sm font-medium text-gray-600">
        <Link to="/" className="hover:text-purple-500 transition-colors">Home</Link>
        <Link to="/shop" className="hover:text-purple-500 transition-colors">Shop</Link>
      </div>
      <Link to="/cart" className="relative">
        <span className="text-2xl">🛒</span>
        {count > 0 && <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{count}</span>}
      </Link>
    </nav>
  )
}
