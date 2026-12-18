import React from 'react'
import HomeGips from './HomeGips'

let data = [
    {
        url: "https://img.list.am/r/642/104920642.webp",
        title: "2,950֏",
        description: "Բարձրորակ գիպսաստվարաթղթե սալ K + 9,5մմ ՋՐԱԿԱՅՈՒՆ"
    },
    {
        url: "https://img.list.am/r/406/104839406.webp",
        title: "2,800֏",
        description: "Բարձրորակ գիպսաստվարաթղթե սալ K + 12,5մմ (гипсакартон, գիպսակարտոն, գիպսակարդոն)"
    },
    {
        url: "https://img.list.am/r/406/104839406.webp",
        title: "2,800֏",
        description: "Բարձրորակ գիպսաստվարաթղթե սալ K + 12,5մմ (гипсакартон, գիպսակարտոն, գիպսակարդոն)"
    },
    {
        url: "https://img.list.am/f/962/104525962.webp",
        title: "3,500֏",
        description: "Բարձրորակ գիպսաստվարաթղթե սալ K + 12,5մմ ՋՐԱԿԱՅՈՒՆ (гипсакартон, գիպսակարտոն, գիպսակարդոն)"
    }
]

export default function HomeGipsCards() {
  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <h1 className="text-2xl font-bold col-span-full">Գիպսեստվարաթուղթ և պրոֆիլներ</h1>  
        {data.map((el, i) => (
          <HomeGips
            key={i}
            url={el.url}
            title={el.title}
            description={el.description}
          />
        ))}
    </div>
  )
}
