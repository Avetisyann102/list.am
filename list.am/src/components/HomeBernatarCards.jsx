import { useState } from "react";
import HomeBernatar from "./HomeBernatr";

const data = [
  {
    url: "https://img.list.am/f/480/103598480.webp",
    title: "15,000 ֏ ծառայության համար",
    description: "Մանիպուլյատրի աշխատանքներ",
  },
  {
    url: "https://img.list.am/f/006/104949006.webp",
    title: "5,000 ֏ ժամում",
    description: "Բեռների փոխադրում, բեռնափոխադրում",
  },
  {
    url: "https://img.list.am/f/810/105013810.webp",
    title: "100,000 ֏ ծառայության համար",
    description: "BOBCAT մինի բեռնիչի վարձույթ Բեռնիչի ծառայություններ",
  },
  {
    url: "https://img.list.am/f/274/105000274.webp",
    title: "100,000 ֏ ծառայության համար",
    description:
      "Շինարարական և հատուկ տեխնիկայի վարձույթ Բեռնափոխադրում Փոխանցումով, ԱԱՀ-ով",
  },
  {
    url: "https://img.list.am/f/073/100370073.webp",
    title: "300 ֏ կմ-ի համար",
    description: "Բեռնափոխադրումներ ամբողջ Հայաստանում",
  },
  {
    url: "https://img.list.am/f/637/101407637.webp",
    title: "300 ֏ կմ-ի համար",
    description: "Բեռնափոխադրում նաև կենտրոնում",
  },
  {
    url: "https://img.list.am/f/712/105013712.webp",
    title: "100,000 ֏ ծառայության համար",
    description:
      "Ավազ, խիճ, շեբեն, բազալտի ջարդոն Վաճառք և տեղափոխում TONAR 40 կուբ",
  },
  {
    url: "https://img.list.am/f/634/91821634.webp",
    title: "25,000 ֏ ծառայության համար",
    description: "Մանիպուլիատոր ամբարձիչ",
  },
];

export default function HomeBernatarCards() {
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favourites") || "[]"),
  );

  function toggleFavourite(item) {
    let updated;

    if (favourites.some((el) => el.url === item.url)) {
      updated = favourites.filter((el) => el.url !== item.url);
    } else {
      updated = [...favourites, { ...item, type: "bernatar" }];
    }

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));

    window.dispatchEvent(new Event("favouritesUpdated"));
  }

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <h1 className="text-2xl font-bold col-span-full">Բեռնափոխադրումներ</h1>

      {data.map((el) => (
        <HomeBernatar
          key={el.url}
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
