import React from 'react'

export default function CategoryCard() {
  return (
      <div className="bg-blue-50 p-4 rounded-lg hover:shadow-lg transition">
      <p className="text-center font-semibold mt-3">{title}</p>
      <img src={image} alt={title} className="w-32 h-32 object-contain" />
      
    </div>
  )
}
