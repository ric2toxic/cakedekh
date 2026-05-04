/* eslint-disable no-unused-expressions */
/* eslint-disable linebreak-style */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// eslint-disable-next-line no-unused-vars
import logo from "../../logo.svg";
import Header from "../header/Header";
import Banner from "./Banner";
import FeaturedCategories from "../featuredCategories/FeaturedCategories";
import HomepageBanner from "./HomepageBanner";
import Footer from "../footer/Footer";
// import OtherCategory from "../otherCategory/OtherCategory";
import HomepageTrendingData from "./HomepageTrendingData";

import "./Dashboard.css";

const Dashboard = () => {
  return (
    <>
      <Header />
      <section className="sticky-banner">
        <Banner />
        <div className="container-fluid">
          <FeaturedCategories />
          <HomepageBanner />
          {/* <OtherCategory /> */}
          <HomepageTrendingData />
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Dashboard;
