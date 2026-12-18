import React from 'react'
import HomeBernatar from './HomeBernatr'

let data = [
    {
        url: "https://img.list.am/f/480/103598480.webp",
        title: "Մանիպուլյատրի աշխատանքներ",
        description: "15,000 ֏ ծառայության համար"
    },
    {
        url: "https://img.list.am/f/006/104949006.webp",
        title: "Բեռների փոխադրում, բեռնափոխադրում",
        description: "5,000 ֏ ժամում"
    },
    {
        url: "https://img.list.am/f/810/105013810.webp",
        title: "BOBCAT մինի բեռնիչի վարձույթ Բեռնիչի ծառայություններ",
        description: "100,000 ֏ ծառայության համար" 
    },
    {
        url: "https://img.list.am/f/274/105000274.webp",
        title: "Շինարարական և հատուկ տեխնիկայի վարձույթ Բեռնափոխադրում Փոխանցումով, ԱԱՀ-ով",
        description: "100,000 ֏ ծառայության համար"
    },
    {
        url: "https://img.list.am/f/073/100370073.webp",
        title: "Բեռնափոխադրումներ ամբողջ Հայաստանում",
        description: "300 ֏ կմ-ի համար"
    },
    {
        url: "https://img.list.am/f/637/101407637.webp",
        title: "Բեռնափոխադրում նաև կենտրոնում",
        description: "300 ֏ կմ-ի համար"
    },
    {
        url: "https://img.list.am/f/712/105013712.webp",
        title: "Ավազ, խիճ, շեբեն, բազալտի ջարդոն Վաճառք և տեղափոխում TONAR 40 կուբ",
        description: "100,000 ֏ ծառայության համար"
    },
    {
        url: "https://img.list.am/f/634/91821634.webp",
        title: "Մանիպուլիատոր ամբարձիչ",
        description: "25,000 ֏ ծառայության համար"
    }
    
    

]

export default function HomeBernatarCards() {
  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <h1 className="text-2xl font-bold col-span-full">Բեռնափոխադրումներ</h1>  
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