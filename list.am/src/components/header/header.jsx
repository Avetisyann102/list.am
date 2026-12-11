function Header() {
  return (
    <header className="flex items-center flex-col px-4">
      <div className="w-full h-16 bg-black text-white flex items-center justify-evenly px-4 gap-10">
        <div className="flex gap-10">
            <a className="text-white hover:underline" href="#">Ստեղծել Ձեր խանութը</a>
            <a className="text-white hover:underline" href="#">Նույնականացում</a>
            <a className="text-white hover:underline" href="#">List Առաքում</a>
            <a className="text-white hover:underline" href="#">List Գովազդ<span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">Նոր</span></a>
        </div>
        <div className="flex gap-10">
            <a className="text-white hover:underline" href="#">Տեղեկանք</a>
            <a className="text-white hover:underline" href="#">Հետադարձ կապ</a>
        </div>
      </div>
      <div className="w-full h-16 bg-white flex items-center justify-between px-4 gap-10">
        <div className="flex">
            <img src="https://www.list.am/img/redesign/icons/christmas/logo_ornament.svg?v=2" alt="List.am Logo" className="h-8" />
            <img src="https://www.list.am/img/redesign/icons/christmas/logo_wordmark.svg" alt="List.am Text Logo" className="h-8" />
        </div>
        <div>
            <a href="#" className="text-blue-500 border border-blue-500 hover:bg-blue-50 hover:text-blue-500 px-4 py-2 rounded">Մուտք</a>
            <a href="#" className="text-white border border-blue-500 bg-blue-500 hover:bg-blue-400 hover:text-white px-4 py-2 rounded ml-2">Տեղադրել հայտարարություն</a>
        </div>
      </div>
      <div className="w-full h-16 bg-white flex items-center justify-between px-4 gap-10">
        <div className="flex gap-10 w-full">
            <a href="#" className="text-blue-500 border border-blue-50 bg-blue-50 hover:text-blue-500 px-4 py-2 rounded">Բաժիններ</a>
            <input type="text" placeholder="Որոնել" className="border border-gray-100 bg-gray-200 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded px-4 py-2 w-full h-[50px]" />
        </div>
      </div>
    </header>
  )
}

export default Header
