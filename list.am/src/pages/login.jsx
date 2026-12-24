import React from 'react'
import { Link } from "react-router-dom";

export default function login() {
  return (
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
    </div>
  )
}
