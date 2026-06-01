import React from 'react'
export default function Loader() {
  return (
    <div className="fixed inset-0 bg-[#F8F7FF] flex flex-col items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"/>
      <p className="text-purple-500 text-sm tracking-widest font-light">LOADING 3D EXPERIENCE</p>
    </div>
  )
}
