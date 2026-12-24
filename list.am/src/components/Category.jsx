import React from "react";
import CategoryCard from "./CategoryCard";

let data = [
  {
    title: "Անշարժ գույք",
    url: "https://www.list.am/img/redesign/home/tiles/new-year/real-estate.webp",
    href: "/ansharjGuyq.jsx"
  },
  {
    title: "Տրանսպորտ",
    url: "https://www.list.am/img/redesign/home/tiles/new-year/vehicles.webp",
    href: "/transport.jsx"
  },
  {
    title: "Պահեստամասեր և աքսեսուարներ",
    url: "https://www.list.am/img/redesign/home/tiles/new-year/autoparts-2.webp",
    href: "/pahestamaser.jsx"
  },
  {
    title: "Էլեկտրոնիկա",
    url: "https://www.list.am/img/redesign/home/tiles/new-year/electronics-2.webp",
    href: "/elektronika.jsx"
  },
  {
    title: "Աշխատանք",
    url: "https://www.list.am/img/redesign/home/tiles/new-year/jobs.webp",
    href: "/ashxatanq.jsx"
  },
  {
    title: "Ծառայություններ",
    url: "https://www.list.am/img/redesign/home/tiles/new-year/services.webp",
    href: "/carayutyunner.jsx"
  },
];

export default function Category() {
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 p-16 lg:grid-cols-6 gap-4 cursor-pointer">
        {data.map((el, i) => (
          <CategoryCard title={el.title} href={el.href} url={el.url} key={i} />
        ))}
      </div>
    </div>
  );
}
