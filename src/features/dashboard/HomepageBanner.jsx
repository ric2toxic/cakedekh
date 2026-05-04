/* eslint-disable no-unused-expressions */
/* eslint-disable linebreak-style */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
import "./HomepageBanner.css";
import AOS from "aos";
import "aos/dist/aos.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// eslint-disable-next-line no-unused-vars
import banner1 from "../../images/banners/banner-sale.jpg";
import banner2 from "../../images/banners/banner-8.jpg";
import banner3 from "../../images/banners/banner-9.jpg";
import banner4 from "../../images/banners/banner-10.jpg";
import banner5 from "../../images/banners/banner-11.jpg";

const HomepageBanner = () => {
  useEffect(() => {
    AOS.init();
  }, [1]);
  return (
    <div className="pt-4 mb-4 mb-lg-10">
      <div className="row g-4">
        <div
          className="col-8 col-md-6 col-xl-6 position-relative"
          data-aos="fade-right"
        >
          <picture className="position-relative z-index-10">
            <img className="w-100 roundedHpB1rem" src={banner1} alt="test" />
          </picture>
          <div className="position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center z-index-20">
            <div className="py-6 px-5 px-lg-10 text-center w-100">
              <h2 className="display-1 mb-3 fw-bold text-white">
                <span className="text-outline-light">Flash</span> Sale
              </h2>
              <p className="fs-5 fw-light text-white d-none d-md-block">
                Our yearly flash sale is now on! Grab yourself a bargain from
                the world's leading streetwear brands.
              </p>
              <a
                href="./category.html"
                className="btn btn-psuedo text-white"
                role="button"
              >
                Shop All Sale Items
              </a>
            </div>
          </div>
        </div>
        <div className="col-4 col-md-6 col-xl-6" data-aos="fade-left">
          <div className="row g-4 justify-content-end hideMorethan22">
            <div className="col-12 col-md-6 d-flex hideMorethan2">
              <div className="card position-relative overflow-hidden roundedHpB1rem">
                <picture className="position-relative z-index-10 d-block bg-light">
                  <img
                    className="w-100"
                    src={banner2}
                    alt="HTML Bootstrap Template"
                  />
                </picture>
                <div className="card-overlay">
                  <p className="lead fw-bolder mb-2">The Jordan Delta 2</p>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo text-white py-2"
                    role="button"
                  >
                    Shop Kicks
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 d-flex hideMorethan2">
              <div className="card position-relative overflow-hidden roundedHpB1rem">
                <picture className="position-relative z-index-10 d-block bg-light">
                  <img className="w-100" src={banner3} alt="HTML Bootstrap" />
                </picture>
                <div className="card-overlay">
                  <p className="lead fw-bolder mb-2">Latest Mens Shirts</p>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo text-white py-2"
                    role="button"
                  >
                    Shop New
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 d-flex hideMorethan2">
              <div className="card position-relative overflow-hidden roundedHpB1rem">
                <picture className="position-relative z-index-10 d-block bg-light">
                  <img className="w-100" src={banner4} alt="HTML Bootstrap" />
                </picture>
                <div className="card-overlay">
                  <p className="lead fw-bolder mb-2">KiiKii Osake Tees</p>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo text-white py-2"
                    role="button"
                  >
                    Shop T-Shirts
                  </a>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6 d-flex hideMorethan2">
              <div className="card position-relative overflow-hidden roundedHpB1rem">
                <picture className="position-relative z-index-10 d-block bg-light">
                  <img className="w-100" src={banner5} alt="HTML Bootstrap" />
                </picture>
                <div className="card-overlay">
                  <p className="lead fw-bolder mb-2">Multibuy Womens Shirts</p>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo text-white py-2"
                    role="button"
                  >
                    Shop Sale Items
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomepageBanner;
