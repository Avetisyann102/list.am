import HomeHouses from "./HomeHouses";
import React from 'react'

let data = [
    {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    },{
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
        title: "58,000,000֏",
        description: "3 սենյականոց բնակարան Իսահակյան թաղամասում"
    }
    
]

export default function HomeHousesCards() {
  return (
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              <h1 className="text-2xl font-bold col-span-full">Բնակարանների վաճառք </h1>  
              {data.map((el, i) => (
              <HomeHouses
                key={i}
                url={el.url}
                title={el.title}
                description={el.description}
              />
            ))}
            </div>
  )
}
