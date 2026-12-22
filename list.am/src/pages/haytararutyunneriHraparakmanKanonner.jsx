import React from 'react'

export default function haytararutyunneriHraparakmanKanonner() {
  return (
    <div className="max-w-287,5 mx-auto flex flex-col md:flex-row gap-0 p-5">

      <div className="w-full md:w-[70%] pr-10">
        <p className="text-sm text-gray-500 mb-5">
          <a className='hover:text-blue-500' href='/'>Գլխավոր</a>　›　<a className='hover:text-blue-500' href='/information'>Տեղեկանք</a>　›　Ընդհանուր տեղեկություններ
        </p>
        <h1 className="text-3xl font-bold mb-6">
          Հայտարարությունների հրապարակման կանոններ
        </h1>  
        
      </div>
      <div className="hidden md:block w-[30%] border-l border-gray-200 pl-5">

        <a href='/information'><h2  className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
          Տեղեկանք
        </h2></a>
        
        <a href='/MerMasin.jsx'><h2  className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
          Մեր մասին
        </h2></a>
        
        <a href='/haytararutyunneriHraparakmanKanonner.jsx'><h2  className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
          Հաճախակի տրվող հարցեր
        </h2></a>

        <p className="text-lg font-bold text-black mb-5">
          Հայտարարությունների հրապարակման կանոններ
        </p>

        <a href='/ogtagorcmanPaymanner.jsx'><h2  className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
          Օգտագործման պայմաններ
        </h2></a>

        <a href='/gaxtniutyanQaxaqakanutyun.jsx'><h2  className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
          Գաղտնիության քաղաքականություն
        </h2></a>
      </div>

    </div>
  )
}
