import React from 'react'
import { Link } from "react-router-dom";

export default function login() {
  return (
    <div className="flex items-center flex-col gap-5">
        <div className="flex items-center flex-col p-15 gap-5">
        <h1 className="text-2xl">List.am Մուտք</h1>

        <input
            className="w-100 p-3 rounded-lg border border-gray-300 bg-gray-100"
            type="text"
            placeholder="Հեռախոս կամ էլ․փոստ"
        />
        <input
            className="w-100 p-3 rounded-lg border border-gray-300 bg-gray-100"
            type="text"
            placeholder="Գաղտնաբառ"
        />
        <button className='text-white w-100 p-3 rounded-lg border border-blue-600 bg-blue-600'>
            Մուտք
        </button>
        </div>

        <div className="flex items-center flex-col gap-5">
            <p className='flex g-10 p-2 rounded-lg items-center bg-blue-200'><span><img src="https://www.list.am/img/redesign/icons/verified-user-green.svg" alt="" /></span>Հաստատված օգտատեր</p>
            <p >Առանձնացեք imID նշանով</p>
            <button className='text-white w-100 p-3 rounded-lg border border-[#072F31] bg-[#072F31] hover:border-[#113436] hover:bg-[#113436]'>
                Մուտք
            </button>
            <p>կամ</p>
            <div className='flex gap-4'>
                <img src="https://www.list.am/img/social-login/google.svg" alt="" />
                <img src="https://www.list.am/img/social-login/fb.svg" alt="" />
                <img src="https://www.list.am/img/social-login/mailru.svg" alt="" />
                <img src="https://www.list.am/img/social-login/mailru.svg" alt="" />
                <img src="https://www.list.am/img/social-login/yandex.svg" alt="" />
            </div>
            
            <div className='flex items-center flex-col p-15 gap-5'>
                <p>Դեռ գրանցված չե՞ք</p>
                <button className='text-blue-500 w-100 p-3 rounded-lg border border-blue-100 bg-blue-100 hover:border-blue-200 hover:bg-blue-200'>
                    Գրանցում
                </button>
            </div>
        </div>
        
    </div>
  )
}
