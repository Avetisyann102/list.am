
import React, { useState } from "react";

export default function AnsharjGuyq() {
  const [deal, setDeal] = useState("Վաճառք");
  const [type, setType] = useState("Բնակարան");
  const [city, setCity] = useState("Երևան");
  const [rooms, setRooms] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">

      <div className="max-w-[1200px] mx-auto">

        <h1 className="text-2xl font-bold mb-6">
          Անշարժ գույք
        </h1>

        {/* Վաճառք և վարձակալություն */}
        <div className="bg-white rounded-xl p-5 shadow-sm">

          <div className="flex gap-3 mb-6">
            {["Վաճառք", "Վարձակալություն", "Օրավարձով"].map((item) => (
              <button
                key={item}
                onClick={() => setDeal(item)}
                className={`px-6 py-3 rounded-lg border ${
                  deal === item
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-blue-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Գույքի տեսակ */}
          <div className="mb-6">
            <label className="block font-semibold mb-2">
              Գույքի տեսակ
            </label>

            <div className="flex flex-wrap gap-3">
              {["Բնակարան", "Առանձնատուն", "Հողատարածք", "Կոմերցիոն"].map((item) => (
                <button
                  key={item}
                  onClick={() => setType(item)}
                  className={`px-5 py-2 rounded-lg border ${
                    type === item
                      ? "bg-blue-50 border-blue-500 text-blue-600"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Տեղադրություն */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">

            <div>
              <label className="block font-semibold mb-2">
                Քաղաք
              </label>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
              >
                <option>Երևան</option>
                <option>Գյումրի</option>
                <option>Վանաձոր</option>
                <option>Աբովյան</option>
                <option>Արտաշատ</option>
                <option>Էջմիածին</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Սենյակների քանակ
              </label>

              <select
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
              >
                <option value="">Բոլորը</option>
                <option value="1">1 սենյակ</option>
                <option value="2">2 սենյակ</option>
                <option value="3">3 սենյակ</option>
                <option value="4">4 սենյակ</option>
                <option value="5">5 և ավելի</option>
              </select>
            </div>

          </div>

          {/* Գին */}
          <div className="mb-6">
            <label className="block font-semibold mb-2">
              Գին ($)
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Նվազագույն գին"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
              />

              <input
                type="number"
                placeholder="Առավելագույն գին"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Կոճակներ */}
          <div className="flex flex-wrap gap-3">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
              Որոնել
            </button>

            <button
              onClick={() => {
                setDeal("Վաճառք");
                setType("Բնակարան");
                setCity("Երևան");
                setRooms("");
                setMinPrice("");
                setMaxPrice("");
              }}
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              Մաքրել
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
