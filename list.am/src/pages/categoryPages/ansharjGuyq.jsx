
import { CiMap } from "react-icons/ci";
import HomeHousesCards from "../../components/HomeSalesCards/HomeHousesCards";
import React from "react";

export default function AnsharjGuyq() {
  return (
    <div className="w-full min-h-screen bg-white">
      <div className="max-w-[1140px] mx-auto px-5 pt-6">

        <div className="bg-white rounded-2xl shadow-md px-6 py-7 mb-16">

          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Գտեք ձեր տունը
          </h2>

          <div className="flex items-center w-full border border-gray-200 rounded-xl overflow-hidden mb-7 h-[53px]">

            <p className="flex-1 min-w-0 px-4 border-r border-gray-200 text-gray-800">
              Գնել
            </p>

            <p className="flex-[1.4] min-w-0 px-4 border-r border-gray-200 text-gray-800">
              Բնակարաններ
            </p>

            <p className="flex-[1.2] min-w-0 px-4 border-r border-gray-200 text-gray-800">
              Սենյակներ
            </p>

            <p className="flex-1 min-w-0 px-4 border-r border-gray-200 text-gray-800">
              Գին
            </p>

            <p className="flex-[1.2] min-w-0 px-4 text-gray-800">
              Հայաստան
            </p>

            <button className="h-[44px] px-5 mx-1 rounded-xl bg-blue-50 text-blue-600 font-semibold hover:bg-blue-100 flex items-center justify-center">
              <CiMap size={22} />
            </button>

            <button className="h-[44px] px-5 mr-1 rounded-xl bg-blue-50 text-blue-600 font-semibold whitespace-nowrap hover:bg-blue-100">
              Ցուցադրել 22 000+
            </button>

          </div>

          <p className="text-sm text-gray-500 mb-3">
            Ընտրեք գործարքի տեսակը
          </p>

          <div className="flex gap-3">

            <div className="flex-1 min-w-0 text-center cursor-pointer">
              <div className="h-[112px] bg-[#f5f5f5] rounded-xl flex items-center justify-center overflow-hidden">
                <img src="https://category-assets.list.am/category-illustrations/62/tile-def7c3ddb4e8b8ff.webp" alt="" className="w-full h-full object-contain" />
              </div>
              <p className="mt-2 text-sm text-gray-900">Վաճառք</p>
            </div>

            <div className="flex-1 min-w-0 text-center cursor-pointer">
              <div className="h-[112px] bg-[#f5f5f5] rounded-xl flex items-center justify-center overflow-hidden">
                <img src="https://category-assets.list.am/category-illustrations/63/tile-e09a9c9632a0ee2e.webp" alt="" className="w-full h-full object-contain" />
              </div>
              <p className="mt-2 text-sm text-gray-900">Երկարաժամկետ</p>
            </div>

            <div className="flex-1 min-w-0 text-center cursor-pointer">
              <div className="h-[112px] bg-[#f5f5f5] rounded-xl flex items-center justify-center overflow-hidden">
                <img src="	https://category-assets.list.am/category-illustrations/222/tile-3162f58d4c275690.webp" alt="" className="w-full h-full object-contain" />
              </div>
              <p className="mt-2 text-sm text-gray-900">Օրավարձով</p>
            </div>

            <div className="flex-1 min-w-0 text-center cursor-pointer">
              <div className="h-[112px] bg-[#f5f5f5] rounded-xl flex items-center justify-center overflow-hidden">
                <img src="https://category-assets.list.am/category-illustrations/269/tile-991e1109e2f92330.webp" alt="" className="w-full h-full object-contain" />
              </div>
              <p className="mt-2 text-sm text-gray-900">Նորակառույց</p>
            </div>

            <div className="flex-1 min-w-0 text-center cursor-pointer">
              <div className="h-[112px] bg-[#f5f5f5] rounded-xl flex items-center justify-center overflow-hidden">
                <img src="	https://category-assets.list.am/category-illustrations/1453/tile-e147b6fe75aab2e4.webp" alt="" className="w-full h-full object-contain" />
              </div>
              <p className="mt-2 text-sm text-gray-900">Արտերկրում</p>
            </div>

          </div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Թոփ հայտարարություններ
        </h2>
        <HomeHousesCards/>
      </div>
    </div>
  );
}
