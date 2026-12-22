import { CiHeart } from "react-icons/ci";

export default function HomeCars({
  url,
  title,
  description,
  isFavourite,
  onToggleFavourite
}) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center justify-center gap-2">
      <img
        src={url}
        alt={title}
        className="w-full h-40 object-contain"
      />

      <h1 className="font-bold text-lg">{title}</h1>

      <div className="flex gap-4">
        <p className="text-sm text-gray-600">{description}</p>

        <CiHeart
          className={`text-[50px] cursor-pointer ${
            isFavourite ? "text-red-500" : "text-black"
          }`}
          onClick={onToggleFavourite}
        />
      </div>
    </div>
  );
}