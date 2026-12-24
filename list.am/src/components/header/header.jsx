
import React from "react";
import { Link } from "react-router-dom";
import { FaBasketShopping } from "react-icons/fa6";
import { FaCamera } from "react-icons/fa";

export default function Header() {
  return (
    <header className="w-full flex flex-col items-center">

      <div className="w-full h-10 bg-[#171717] text-white flex items-center justify-between px-8">

        <div className="flex items-center gap-8 text-xs">
          <a href="#" className="hover:underline">
            Ստեղծել Ձեր խանութը
          </a>

          <a href="/login" className="hover:underline">
            Նույնականացում
          </a>

          <a href="#" className="hover:underline">
            List Առաքում
          </a>

          <a href="#" className="hover:underline flex items-center gap-2">
            List Գովազդ
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              Նոր
            </span>
          </a>
        </div>

        <div className="flex items-center gap-8 text-xs">
          <Link to="/information" className="hover:underline">
            Տեղեկանք
          </Link>

          <Link to="/hetadardzKap" className="hover:underline">
            Հետադարձ կապ
          </Link>

          <span className="text-lg">🇦🇲</span>
        </div>

      </div>

      <div className="w-full max-w-292.5 h-19 flex items-center justify-between px-4">

        <Link to="/" className="flex items-center gap-1">
          <img
            src="https://www.list.am/img/redesign/icons/christmas/logo_ornament.svg?v=2"
            alt="List.am Logo"
            className="h-12"
          />

          <img
            src="https://www.list.am/img/redesign/icons/christmas/logo_wordmark.svg"
            alt="List.am"
            className="h-9"
          />
        </Link>

        <div className="flex items-center gap-4">

          <Link to="/favourite">
            <FaBasketShopping className="text-2xl cursor-pointer hover:text-blue-500" />
          </Link>

          <Link
            to="/login"
            className="text-blue-500 border border-blue-500 hover:bg-blue-50 px-5 py-2 rounded-full"
          >
            Մուտք
          </Link>

          <Link
            to="/create"
            className="text-white bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full"
          >
            Տեղադրել հայտարարություն
          </Link>

        </div>
      </div>

      <div className="w-full max-w-292.5 h-16.25 flex items-center gap-3 px-4">

        <button className="text-blue-500 border border-blue-50 bg-blue-50 hover:bg-blue-100 px-5 py-3 rounded-xl flex items-center gap-3">
          <span className="text-xl">☰</span>
          Բաժիններ
        </button>

        <div className="flex items-center bg-gray-100 hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-xl px-4 w-full h-14">

          <span className="text-gray-400 text-2xl mr-3">⌕</span>

          <input
            type="text"
            placeholder="Որոնում"
            className="bg-transparent outline-none w-full h-full"
          />

          <FaCamera className="text-blue-500 text-xl cursor-pointer" />

        </div>

      </div>

    </header>
  );
}
