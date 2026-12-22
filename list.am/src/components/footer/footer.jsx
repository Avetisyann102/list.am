import React from 'react'
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 py-4 text-center">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4">
        <p className="text-black">© 2005-2026 List.am</p>

        <div className="flex flex-wrap justify-center gap-6">
          <Link
            className="text-black hover:text-blue-500"
            to="/information"
          >
            Տեղեկանք
          </Link>

          <Link className="text-black hover:text-blue-500" to="/hetadardzKap">
               Հետադարձ կապ
            </Link>

          <a className="text-black hover:text-blue-500" href="/ogtagorcmanPaymanner.jsx">
            Օգտագործման համաձայնագիր
          </a>
        </div>
      </div>
    </footer>
  )
}
