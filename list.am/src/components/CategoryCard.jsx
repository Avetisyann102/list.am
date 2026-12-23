import React from "react";

export default function CategoryCard({ url, title , href }) {
  return (
    <a href={href} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center justify-center gap-2">
      <p className="text-center font-semibold mt-3">{title}</p>
      <img src={url} alt={title} className="w-32 h-32 object-contain" />
    </a>
  );
}
