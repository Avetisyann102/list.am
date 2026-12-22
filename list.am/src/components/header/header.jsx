import React from "react";
import { Link } from "react-router-dom";
import { FaBasketShopping } from "react-icons/fa6";

export default function Header() {
  return (
    <header className="flex items-center flex-col px-4">
      <div className="w-full h-16 bg-black text-white flex items-center justify-between px-4 gap-10">
        <div className="flex gap-10">
          <a className="text-white hover:underline" href="#">
            Ստեղծել Ձեր խանութը
          </a>
          <a className="text-white hover:underline" href="#">
            Նույնականացում
          </a>
          <a className="text-white hover:underline" href="#">
            List Առաքում
          </a>
          <a className="text-white hover:underline" href="#">
            List Գովազդ
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              Նոր
            </span>
          </a>
        </div>

        <div className="flex gap-10">
          <Link className="text-white hover:underline" to="/information">
            Տեղեկանք
          </Link>

          <Link className="text-white hover:underline" to="/hetadardzKap">
            Հետադարձ կապ
          </Link>
        </div>
      </div>

      <div className="w-full h-16 bg-white flex items-center justify-between px-4 gap-10">
        <Link to="/" className="flex items-center gap-1">
          <img
            src="https://www.list.am/img/redesign/icons/christmas/logo_ornament.svg?v=2"
            alt="List.am Logo"
            className="h-8"
          />
          <img
            src="https://www.list.am/img/redesign/icons/christmas/logo_wordmark.svg"
            alt="List.am"
            className="h-8"
          />
        </Link>

        <div className="flex">
          <div className="flex gap-4">
            <a href="favourite.jsx">
              <FaBasketShopping className="text-[50px] cursor-pointer " />
            </a>
            <a
              href="#"
              className="text-blue-500 border border-blue-500 hover:bg-blue-50 px-4 py-2 rounded"
            >
              Մուտք
            </a>
          </div>
          <a
            href="#"
            className="text-white border border-blue-500 bg-blue-500 hover:bg-blue-400 px-4 py-2 rounded ml-2"
          >
            Տեղադրել հայտարարություն
          </a>
        </div>
      </div>

      <div className="w-full h-16 bg-white flex items-center justify-between px-4 gap-10">
        <div className="flex gap-10 w-full">
          <a
            href="#"
            className="text-blue-500 border border-blue-50 bg-blue-50 px-4 py-3 rounded"
          >
            Բաժիններ
          </a>

          <input
            type="text"
            placeholder="Որոնել"
            className="border border-gray-100 bg-gray-200 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-4 py-2 w-full h-12,5"
          />
        </div>
      </div>
    </header>
  );
}
