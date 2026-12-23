import React from "react";

export default function HetadardzKap() {
  return (
    <div className="max-w-287,5 mx-auto flex flex-col md:flex-row gap-0 p-5">
      <div className="w-full md:w-[70%] pr-10">
        <p className="text-sm text-gray-500 mb-5">
          <a className="hover:text-blue-500" href="/">
            Գլխավոր
          </a>
          　›　
          <a className="hover:text-blue-500" href="/information">
            Տեղեկանք
          </a>
          　›　Հետադարձ կապ
        </p>

        <h1 className="text-3xl font-bold mb-6">Հետադարձ կապ</h1>

        <p className="text-base leading-7 mb-5">
          Ունե՞ք դիտողություններ՝ գրեք մեզ: Մենք գնահատում ենք հետադարձ կապը: Սա
          Ձեր կարծիքն է, և Ձեր առաջարկներն օգնում են մեզ բարելավել այն:
        </p>

        <p className="text-base leading-7 mb-6">
          Խնդրում ենք նկարագրել Ձեր հարցը հնարավորինս մանրամասն: Եթե Ձեր հարցը
          կապված է արդեն գոյություն ունեցող հայտարարության հետ, խնդրում ենք նշել
          հայտարարության համարը:
        </p>

        <h2 className="text-xl font-bold mb-3">Օգտակար տեղեկատվություն</h2>

        <div className="flex flex-col gap-2 mb-8 text-blue-600 underline">
          <a href="#">Հաճախակի տրվող հարցեր</a>
          <a href="#">
            Ինչո՞ւ են հեռացվում և արգելափակվում հայտարարությունները
          </a>
          <a href="#">Ինչպե՞ս տեղեկացնել խախտման մասին</a>
        </div>
        <div className="bg-gray-100 rounded-xl p-5">
          <div className="flex items-center gap-5 mb-5">
            <label className="w-1/2">Ձեր էլ.փոստի հասցեն</label>
            <input
              type="email"
              className="w-1/2 border rounded-md p-3 outline-none"
            />
          </div>

          <div className="flex items-center gap-5 mb-5">
            <label className="w-1/2">Ձեր հաղորդագրությունը</label>
            <input
              type="text"
              className="w-1/2 border rounded-md p-3 outline-none"
            />
          </div>

          <div className="flex items-start gap-5 mb-5">
            <label className="w-1/2">Անվտանգության կոդ</label>
            <textarea className="w-1/2 border rounded-md p-3 outline-none h-32 resize-none" />
          </div>

          <button className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700">
            Ուղարկել
          </button>
        </div>
      </div>
      <div className="hidden md:block w-[30%] border-l border-gray-200 pl-5">
        <a href="/information">
          <h2 className="text-gray-500 font-bold cursor-pointer hover:text-blue-600">
            Տեղեկանք
          </h2>
        </a>

        <p className="text-lg font-bold text-black mb-5">Հետադարձ կապ</p>
      </div>
    </div>
  );
}
