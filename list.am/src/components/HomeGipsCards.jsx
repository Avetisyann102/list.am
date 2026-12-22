import { useState } from "react";
import HomeGips from "./HomeGips";

const data = [
  {
    url: "https://img.list.am/r/642/104920642.webp",
    title: "2,950֏",
    description: "Բարձրորակ գիպսաստվարաթղթե սալ K + 9,5մմ ՋՐԱԿԱՅՈՒՆ",
  },
  {
    url: "https://img.list.am/r/406/104839406.webp",
    title: "2,800֏",
    description:
      "Բարձրորակ գիպսաստվարաթղթե սալ K + 12,5մմ (гипсакартон, գիպսակարտон, գիպսակարդон)",
  },
  {
    url: "https://img.list.am/r/406/104839406.webp",
    title: "2,800֏",
    description:
      "Բարձրորակ գիպսաստվարաթղթե սալ K + 12,5մմ (гипсакартон, գիպսակարտон, գիպսակարդон)",
  },
  {
    url: "https://img.list.am/f/962/104525962.webp",
    title: "3,500֏",
    description:
      "Բարձրորակ գիպսաստվարաթղթե սալ K + 12,5մմ ՋՐԱԿԱՅՈՒՆ (гипсакартон, գիպսակարտոն, գիպсակարդон)",
  },
];

export default function HomeGipsCards() {
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favourites") || "[]"),
  );

  function toggleFavourite(item) {
    let updated;

    if (favourites.some((el) => el.url === item.url)) {
      updated = favourites.filter((el) => el.url !== item.url);
    } else {
      updated = [...favourites, { ...item, type: "gips" }];
    }

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
    window.dispatchEvent(new Event("favouritesUpdated"));
  }

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <h1 className="text-2xl font-bold col-span-full">
        Գիպսաստվարաթուղթ և պրոֆիլներ
      </h1>

      {data.map((el, i) => (
        <HomeGips
          key={`${el.url}-${el.title}-${i}`}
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
