import React from 'react'

export default function BiznesPagesCard({ url }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg "> 
        
        <img src={url} className="w-16 h-16" />
    </div>
  )
}
