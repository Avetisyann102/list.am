
import { useState } from "react";
import HomeHouses from "./HomeHouses";

const data = [
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "58,000,000֏",
    description: "3 սենյականոց բնակարան Իսահակյան թաղամասում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "45,000,000֏",
    description: "2 սենյականոց բնակարան Երևանում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "65,000,000֏",
    description: "4 սենյականոց բնակարան Երևանում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "38,000,000֏",
    description: "2 սենյականոց բնակարան Իսահակյան թաղամասում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "72,000,000֏",
    description: "3 սենյականոց բնակարան կենտրոնում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "52,000,000֏",
    description: "3 սենյականոց բնակարան Երևանում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "89,000,000֏",
    description: "4 սենյականոց բնակարան կենտրոնում",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlRnPQ1zpYxCbukqqwidRzOiBhZOAhFPzxEkj16uJT5Q&s=10",
    title: "33,000,000֏",
    description: "2 սենյականոց բնակարան Երևանում",
  },
];

export default function HomeHousesCards() {
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favourites") || "[]")
  );

  function toggleFavourite(house) {
    let updated;

    if (favourites.some((item) => item.title === house.title)) {
      updated = favourites.filter((item) => item.title !== house.title);
    } else {
      updated = [...favourites, house];
    }

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));

    window.dispatchEvent(new Event("favouritesUpdated"));
  }

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <h1 className="text-2xl font-bold col-span-full">
        Բնակարանների վաճառք
      </h1>

      {data.map((el) => (
        <HomeHouses
          key={el.title + el.description}
          url={el.url}
          title={el.title}
          description={el.description}
          isFavourite={favourites.some(
            (item) => item.title === el.title
          )}
          onToggleFavourite={() => toggleFavourite(el)}
        />
      ))}
    </div>
  );
}
