import React from 'react'
import HomeBernatar from './HomeBernatr'

let data = [
    {
        url: "https://img.list.am/f/480/103598480.webp",
        title: "Մանիպուլյատրի աշխատանքներ",
        description: "15,000 ֏ ծառայության համար"
    },
    
    
    

]

export default function HomeBernatarCards() {
  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <h1 className="text-2xl font-bold col-span-full">Գիպսեստվարաթուղթ և պրոֆիլներ</h1>  
        {data.map((el, i) => (
          <HomeBernatar
            key={i}
            url={el.url}
            title={el.title}
            description={el.description}
          />
        ))}
    </div>
  )
}