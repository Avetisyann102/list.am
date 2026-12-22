import { useState, useEffect } from "react";
import HomeCars from "../components/HomeCars";

export default function Favourite() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    function loadFavourites() {
      const saved = JSON.parse(
        localStorage.getItem("favourites") || "[]"
      );

      setFavourites(saved);
    }

    loadFavourites();

    window.addEventListener("favouritesUpdated", loadFavourites);

    return () => {
      window.removeEventListener("favouritesUpdated", loadFavourites);
    };
  }, []);

  function removeFavourite(title) {
    const updated = favourites.filter(
      (item) => item.title !== title
    );

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));

    window.dispatchEvent(new Event("favouritesUpdated"));
  }

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-6">
        Իմ ընտրված մեքենաները
      </h1>

      {favourites.length === 0 ? (
        <p className="text-gray-500">
          Դեռ ընտրված մեքենաներ չկան։
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favourites.map((car) => (
            <HomeCars
              key={car.title}
              url={car.url}
              title={car.title}
              description={car.description}
              isFavourite={true}
              onToggleFavourite={() => removeFavourite(car.title)}
            />
          ))}
        </div>
      )}
    </div>
  );
}