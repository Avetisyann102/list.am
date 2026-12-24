import HomeCarsCards from "../../components/HomeSalesCards/HomeCarsCards";
import React from "react";

export default function Transport() {
  return (
    <div className="w-full min-h-screen bg-white">
      <div className="max-w-[1140px] mx-auto px-5 pt-3">

        <div className="flex gap-3 h-[220px]">

          <div className="flex-[1.1] min-w-0 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
            <p className="relative z-10 font-semibold text-sm">
              Մարդատար մեքենաներ
            </p>
            <img src="https://www.list.am/img/redesign/vehicles-landing/tile-passenger-cars.png" alt="" className="absolute bottom-0 right-0 w-full h-[110px] object-contain" />
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="flex-1 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
              <p className="relative z-10 font-semibold text-sm">
                Նոր մեքենաներ
              </p>
              <img src="https://www.list.am/img/redesign/vehicles-landing/tile-new-cars.png" alt="" className="absolute bottom-0 right-0 w-[80%] h-[65px] object-contain" />
            </div>

            <div className="flex-1 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
              <p className="relative z-10 font-semibold text-sm">
                Հիբրիդ և էլեկտրական
              </p>
              <img src="https://www.list.am/img/redesign/vehicles-landing/tile-hybrid-electric.png" alt="" className="absolute bottom-0 right-0 w-[80%] h-[65px] object-contain" />
            </div>
          </div>

          <div className="flex-1 min-w-0 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
            <p className="relative z-10 font-semibold text-sm">
              Պահեստամասեր և պարագաներ
            </p>
            <img src="https://www.list.am/img/redesign/vehicles-landing/tile-parts.png" alt="" className="absolute bottom-0 right-0 w-full h-[120px] object-contain" />
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="flex-1 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
              <p className="relative z-10 font-semibold text-sm">
                Բեռնատարներ
              </p>
              <img src="https://www.list.am/img/redesign/vehicles-landing/tile-trucks.png" alt="" className="absolute bottom-0 right-0 w-[80%] h-[65px] object-contain" />
            </div>

            <div className="flex-1 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
              <p className="relative z-10 font-semibold text-sm">
                Մոտոցիկլետներ
              </p>
              <img src="https://www.list.am/img/redesign/vehicles-landing/tile-moto.png" alt="" className="absolute bottom-0 right-0 w-[80%] h-[65px] object-contain" />
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="flex-1 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
              <p className="relative z-10 font-semibold text-sm">
                Ջրային տրանսպորտ
              </p>
              <img src="https://www.list.am/img/redesign/vehicles-landing/tile-water.png" alt="" className="absolute bottom-0 right-0 w-[80%] h-[65px] object-contain" />
            </div>

            <div className="flex-1 bg-[#f5f5f5] rounded-xl overflow-hidden relative p-3">
              <p className="relative z-10 font-semibold text-sm">
                Հեծանիվներ
              </p>
              <img src="https://www.list.am/img/redesign/vehicles-landing/tile-bicycles.png" alt="" className="absolute bottom-0 right-0 w-[80%] h-[65px] object-contain" />
            </div>
          </div>

          <div className="flex-1 min-w-0 bg-[#202020] rounded-xl p-4 text-white relative overflow-hidden">
            <p className="relative z-10 font-bold text-lg">
              Պրեմիում
            </p>
            <p className="relative z-10 text-xs mt-3">
              Տեղադրեք հայտարարությունը մեկ քայլ առաջ։
            </p>
            <img src="https://www.list.am/img/redesign/vehicles-landing/luxe-car.png" alt="" className="absolute bottom-0 right-0 w-full h-[110px] object-contain" />
          </div>

        </div>

        <div className="mt-12">
          <h2 className="text-lg font-bold mb-4">
            Հաճախ որոնված
          </h2>

          <div className="flex flex-wrap gap-2">
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ Մինչև $10,000</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ 2015-ից սկսած</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ Toyota Camry</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ Mercedes-Benz E-Class</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ Kia Forte</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ Niva</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ Ford Transit</p>
            <p className="bg-[#f5f5f5] rounded-lg px-4 py-2 text-sm">↗ BMW 3 Series</p>
          </div>
        </div>

        <h2 className="text-lg font-bold mt-12 mb-5">
          Ընտրված
        </h2>
        <HomeCarsCards/>
      </div>
    </div>
  );
}
