import React from 'react'
import CategoryCard from './CategoryCard'

let data=[
    {
        title:"Անշարժ գույք",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/real-estate.webp"
    },
    {
        title:"Տրանսպորտ",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/vehicles.webp"
    },
    {
        title:"Պահեստամասեր և աքսեսուարներ",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/autoparts-2.webp"
    },
    {
        title:"Էլեկտրոնիկա",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/electronics-2.webp"
    },
    {
        title:"Աշխատանք",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/jobs.webp"
    },
    {
        title:"Ծառայություններ",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/services.webp"

    }


]

export default function Category() {
  return (
    <div>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4'>
            {data.map((item,index)=>(
                <CategoryCard key={index} title={item.title} url={item.url}/>
            ))}
        </div>
    </div>
  )
}
