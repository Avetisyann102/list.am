import React from 'react'

export default function CategoryCard({ url, title }) {
  return (
      <div className="bg-white p-4 rounded-lg  hover:shadow-lg transition">
      <p className="text-center font-semibold mt-3">{title}</p>
      <img src={url} alt={title} className="w-32 h-32 object-contain" />
      
    </div>
  )
}
