import React, { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
const HeroScene = lazy(() => import('../components/3d/HeroScene'))

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0">
        <Suspense fallback={<div className="w-full h-full bg-[#0A0A0F]"/>}>
          <HeroScene />
        </Suspense>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
        <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:1,delay:0.5}}>
          <p className="text-purple-400 text-sm tracking-[0.4em] font-light mb-4">NEXT GENERATION COMMERCE</p>
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none">
            SHOP IN<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">3D</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto mb-10">Experience products in full 3D before you buy. Rotate, zoom, explore every detail.</p>
          <div className="flex gap-4 justify-center">
            <Link to="/shop" className="px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-full font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30">
              Shop Now →
            </Link>
            <Link to="/shop" className="px-8 py-4 glass rounded-full font-semibold hover:border-purple-400 transition-all">
              Browse All
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
