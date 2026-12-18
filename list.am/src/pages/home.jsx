import React from "react";
import Category from "../components/Category";
import BiznesPages from "../components/BiznesPages";
import HomeCarsCards from "../components/HomeCarsCards";
import HomeHousesCards from "../components/HomeHousesCards";
import HomeGipsCards from "../components/HomeGipsCards";
import HomeBernatarCards from "../components/HomeBernatarCards";
import HomePhonesCards from "../components/HomePhonesCards";
import HomePhones from "../components/HomePhones";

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
      <HomePhones/>
      
    </div>
  );
}