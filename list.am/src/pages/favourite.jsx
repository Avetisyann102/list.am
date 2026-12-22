
import { useState, useEffect } from "react";
import HomeCars from "../components/HomeCars";
import HomeHouses from "../components/HomeHouses";
import HomeBernatar from "../components/HomeBernatr";
import HomeGips from "../components/HomeGips";
import HomePhones from "../components/HomePhones";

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

  function removeFavourite(url, type) {
    const updated = favourites.filter(
      (item) => !(item.url === url && item.type === type)
    );

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));

    window.dispatchEvent(new Event("favouritesUpdated"));
  }

  return (
    <div className="p-5">
      {favourites.length === 0 ? (
        <p className="text-gray-500">
          Դեռ ընտրված հայտարարություններ չկան։
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favourites.map((item, index) => {
            if (item.type === "bernatar") {
              return (
                <HomeBernatar
                  key={index}
                  url={item.url}
                  title={item.title}
                  description={item.description}
                  isFavourite={true}
                  onToggleFavourite={() =>
                    removeFavourite(item.url, "bernatar")
                  }
                />
              );
            }

            if (item.type === "gips") {
              return (
                <HomeGips
                  key={index}
                  url={item.url}
                  title={item.title}
                  description={item.description}
                  isFavourite={true}
                  onToggleFavourite={() =>
                    removeFavourite(item.url, "gips")
                  }
                />
              );
            }

            if (item.type === "phones") {
              return (
                <HomePhones
                  key={index}
                  url={item.url}
                  title={item.title}
                  description={item.description}
                  isFavourite={true}
                  onToggleFavourite={() =>
                    removeFavourite(item.url, "phones")
                  }
                />
              );
            }

            if (item.description.includes("բնակարան")) {
              return (
                <HomeHouses
                  key={index}
                  url={item.url}
                  title={item.title}
                  description={item.description}
                  isFavourite={true}
                  onToggleFavourite={() =>
                    removeFavourite(item.url, item.type)
                  }
                />
              );
            }

            return (
              <HomeCars
                key={index}
                url={item.url}
                title={item.title}
                description={item.description}
                isFavourite={true}
                onToggleFavourite={() =>
                  removeFavourite(item.url, item.type)
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
