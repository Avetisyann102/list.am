import { useState } from "react";
import HomePhones from "./HomePhones";

let data = [
  {
    url: "https://img.list.am/f/629/102466629.webp",
    title: "660,000֏",
    description: "Apple iPhone 18 Pro Max, 512 GB, արծաթագույն",
  },
  {
    url: "https://img.list.am/f/793/104992793.webp",
    title: "289,000֏",
    description: "Samsung Galaxy S25 Ultra, 256 GB, մոխրագույն",
  },
  {
    url: "https://img.list.am/f/224/102465224.webp",
    title: "579,000֏",
    description: "Apple iPhone 18 Pro Max, 256 GB, կապույտ",
  },
  {
    url: "https://img.list.am/f/430/102466430.webp",
    title: "660,000֏",
    description: "Apple iPhone 18 Pro Max, 512 GB, բորդո",
  },
  {
    url: "https://img.list.am/f/949/94191949.webp",
    title: "399,000֏",
    description: "Apple iPhone 15 Pro Max, 256 GB, մոխրագույն",
  },
  {
    url: "https://img.list.am/f/200/102466200.webp",
    title: "629,000֏",
    description: "Apple iPhone 18 Pro Max, 512 GB, կապույտ",
  },
  {
    url: "https://img.list.am/f/421/104905421.webp",
    title: "220,000֏",
    description: "Apple iPhone 15 Pro Max, 512 GB, կապույտ",
  },
  {
    url: "https://img.list.am/f/532/102465532.webp",
    title: "579,900֏",
    description: "Apple iPhone 18 Pro, 512 GB, սև",
  },
];

export default function HomePhonesCards() {
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favourites") || "[]"),
  );

  function toggleFavourite(item) {
    let updated;

    if (favourites.some((el) => el.url === item.url)) {
      updated = favourites.filter((el) => el.url !== item.url);
    } else {
      updated = [...favourites, { ...item, type: "phones" }];
    }

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
    window.dispatchEvent(new Event("favouritesUpdated"));
  }

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <h1 className="text-2xl font-bold col-span-full">
        Բջջային հեռախոսներ և սմարթֆոններ
      </h1>

      {data.map((el, i) => (
        <HomePhones
          key={i}
          url={el.url}
          title={el.title}
          description={el.description}
          isFavourite={favourites.some((item) => item.url === el.url)}
          onToggleFavourite={() => toggleFavourite(el)}
        />
      ))}
    </div>
  );
}
