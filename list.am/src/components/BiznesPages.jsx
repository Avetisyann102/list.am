import React from 'react'
import BiznesPagesCard from './BiznesPagesCard'

let data = [
    {
        url:"https://upa.list.am/22240.jpg"
    },
    {
        url:"https://upa.list.am/23652.jpg"
    },
    {
        url:"https://upa.list.am/9466.jpg" 
    },
    {
        url:"https://upa.list.am/5574.jpg"
    },
    {
        url:"https://upa.list.am/27092.jpg"
    },
    {
        url:"https://upa.list.am/8414.jpg"
    },
    {
        url:"https://upa.list.am/24194.jpg"
    },
    {
        url:"https://upa.list.am/13570.jpg"
    }

]

export default function BiznesPages() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition">
        <h1 className="text-xl font-bold mb-2 hover:text-blue-500">Բիզնես էջեր</h1>
        <div className='flex flex-wrap gap-4'>
            {data.map((el,i)=>(
                <BiznesPagesCard url={el.url} key={i}/>
            ))}
        </div>
    </div>
  )
}
