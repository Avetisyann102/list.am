import React from 'react'
import HomePhones from './HomePhones'

let data = [
    {
        url: "https://img.list.am/f/629/102466629.webp",
        title: "Apple iPhone 18 Pro Max, 512 GB, արծաթագույն",
        description: "660,000֏"
    },
    {
        url: "https://img.list.am/f/793/104992793.webp",
        title: "Samsung Galaxy S25 Ultra, 256 GB, մոխրագույն",
        description: "289,000֏"
    },
    {
        url: "https://img.list.am/f/224/102465224.webp",
        title: "Apple iPhone 18 Pro Max, 256 GB, կապույտ",
        description: "579,000֏" 
    },
    {
        url: "https://img.list.am/f/430/102466430.webp",
        title: "Apple iPhone 18 Pro Max, 512 GB, բորդո",
        description: "660,000֏"
    },
    {
        url: "https://img.list.am/f/949/94191949.webp",
        title: "Apple iPhone 15 Pro Max, 256 GB, մոխրագույն",
        description: "399,000֏"
    },
    {
        url: "https://img.list.am/f/200/102466200.webp",
        title: "Apple iPhone 18 Pro Max, 512 GB, կապույտ",
        description: "629,000֏"
    },
    {
        url: "https://img.list.am/f/421/104905421.webp",
        title: "Apple iPhone 15 Pro Max, 512 GB, կապույտ",
        description: "220,000֏"
    },
    {
        url: "https://img.list.am/f/532/102465532.webp",
        title: "Apple iPhone 18 Pro, 512 GB, սև",
        description: "579,900֏"
    }
    
    

]

export default function HomePhonesCards() {
  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <h1 className="text-2xl font-bold col-span-full">Բջջային հեռախոսներ և սմարթֆոններ</h1>  
        {data.map((el, i) => (
          <HomePhones
            key={i}
            url={el.url}
            title={el.title}
            description={el.description}
          />
        ))}
    </div>
  )
}