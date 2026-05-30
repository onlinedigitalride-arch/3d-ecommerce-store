import React, { Suspense, lazy } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../store/products'
import { useCartStore } from '../store/cartStore'
const ProductViewer = lazy(() => import('../components/3d/ProductViewer'))

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const addItem = useCartStore(s => s.addItem)
  if (!product) return <div className="pt-24 text-center">Product not found</div>
  return (
    <div className="min-h-screen pt-24 px-8 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} className="rounded-2xl overflow-hidden">
          <Suspense fallback={<div className="h-96 bg-[#111118] animate-pulse rounded-2xl"/>}>
            <ProductViewer color={product.color} />
          </Suspense>
        </motion.div>
        <motion.div initial={{opacity:0,x:30}} animate={{opacity:1,x:0}}>
          <span className="text-purple-400 text-sm tracking-widest">{product.category}</span>
          <h1 className="text-5xl font-black mt-2 mb-4">{product.name}</h1>
          <p className="text-gray-300 text-lg mb-6">{product.description}</p>
          <div className="flex items-center gap-2 mb-6">
            {'★'.repeat(Math.floor(product.rating)).split('').map((s,i) => <span key={i} className="text-yellow-400">{s}</span>)}
            <span className="text-gray-400 text-sm">{product.rating} rating</span>
          </div>
          <p className="text-gray-400 text-sm mb-8">Only <span className="text-white font-bold">{product.stock}</span> left in stock</p>
          <div className="flex items-center gap-6 mb-8">
            <span className="text-4xl font-black">${product.price}</span>
          </div>
          <div className="flex gap-4">
            <button onClick={() => addItem(product)} className="flex-1 py-4 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:shadow-purple-500/30">
              Add to Cart
            </button>
            <Link to="/cart" className="px-6 py-4 glass rounded-xl font-semibold hover:border-purple-400 transition-all">Cart</Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
