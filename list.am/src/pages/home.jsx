import React from "react";
import Category from "../components/Category";
import BiznesPages from "../components/BiznesPages";
import HomeCarsCards from "../components/HomeSalesCards/HomeCarsCards";
import HomeHousesCards from "../components/HomeSalesCards/HomeHousesCards";
import HomeGipsCards from "../components/HomeSalesCards/HomeGipsCards";
import HomeBernatarCards from "../components/HomeSalesCards/HomeBernatarCards";
import HomePhonesCards from "../components/HomeSalesCards/HomePhonesCards";

export default function Home() {
  return (
    <div>
      <Category />

      <div className="flex my-8">
        <BiznesPages />
        <img
          className="w-75 h-auto"
          src="https://upa.list.am/listcamp_16.jpg?v=1785775439"
          alt=""
        />
      </div>

      <HomeCarsCards />
      <HomeHousesCards />
      <HomeBernatarCards />
      <HomeGipsCards />
      <HomePhonesCards />
    </div>
  );
}
