import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCartStore } from '../store/cartStore'

export default function Cart() {
  const { items, removeItem, clearCart, total } = useCartStore()
  return (
    <div className="min-h-screen pt-24 px-8 max-w-4xl mx-auto">
      <h1 className="text-5xl font-black mb-10">YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">CART</span></h1>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-xl mb-6">Your cart is empty</p>
          <Link to="/shop" className="px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-full font-semibold transition-all">Browse Shop</Link>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {items.map((item, i) => (
              <motion.div key={item.id} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}} className="glass rounded-xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg" style={{background:item.color}}/>
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-gray-400 text-sm">Qty: {item.qty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-bold text-lg">${(item.price * item.qty).toFixed(2)}</span>
                  <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-300 transition-colors">✕</button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="glass rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-semibold">Total</span>
              <span className="text-3xl font-black text-purple-400">${total().toFixed(2)}</span>
            </div>
            <button className="w-full py-4 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:shadow-purple-500/30 mb-3">
              Checkout (Stripe) →
            </button>
            <button onClick={clearCart} className="w-full py-3 glass rounded-xl text-sm text-gray-400 hover:text-white transition-all">Clear Cart</button>
          </div>
        </>
      )}
    </div>
  )
}
