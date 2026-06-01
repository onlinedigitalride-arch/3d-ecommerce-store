import React, { Suspense, lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../store/products'
import { useCartStore } from '../store/cartStore'
const ProductViewer = lazy(() => import('../components/3d/ProductViewer'))

function ProductCard({ product, index }) {
  const addItem = useCartStore(s => s.addItem)
  return (
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:index*0.1}}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-purple-100 transition-all duration-300 border border-gray-100">
      <div className="h-48 bg-[#F8F7FF]">
        <Suspense fallback={<div className="h-48 bg-gray-100 animate-pulse"/>}>
          <ProductViewer color={product.color} />
        </Suspense>
      </div>
      <div className="p-5">
        <span className="text-xs text-purple-500 tracking-widest font-medium">{product.category}</span>
        <h3 className="text-lg font-bold mt-1 mb-1 text-gray-900">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center gap-1 mb-4">
          {'★'.repeat(Math.floor(product.rating)).split('').map((s,i)=><span key={i} className="text-yellow-400 text-sm">{s}</span>)}
          <span className="text-gray-400 text-xs ml-1">{product.rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-gray-900">${product.price}</span>
          <div className="flex gap-2">
            <Link to={`/product/${product.id}`} className="px-3 py-2 border border-gray-200 rounded-lg text-sm hover:border-purple-400 text-gray-600 transition-all">View</Link>
            <button onClick={()=>addItem(product)} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-semibold transition-all">Add</button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Shop() {
  const [cat, setCat] = useState('All')
  const cats = ['All', ...new Set(products.map(p=>p.category))]
  const filtered = cat==='All' ? products : products.filter(p=>p.category===cat)
  return (
    <div className="min-h-screen pt-24 px-8 max-w-7xl mx-auto bg-[#F8F7FF]">
      <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mb-12">
        <h1 className="text-5xl font-black mb-2 text-gray-900">THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-400">COLLECTION</span></h1>
        <p className="text-gray-400">Explore our 3D product universe</p>
      </motion.div>
      <div className="flex gap-3 mb-10 flex-wrap">
        {cats.map(c=>(
          <button key={c} onClick={()=>setCat(c)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${cat===c?'bg-purple-600 text-white shadow-md shadow-purple-200':'bg-white text-gray-600 border border-gray-200 hover:border-purple-400'}`}>{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
        {filtered.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}
      </div>
    </div>
  )
}
