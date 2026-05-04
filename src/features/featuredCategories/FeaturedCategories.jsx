/* eslint-disable no-unused-expressions */
/* eslint-disable linebreak-style */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { connect } from "react-redux";
import "swiper/css";
import "./FeaturedCategories.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// eslint-disable-next-line no-unused-vars
import category7 from "../../images/categories/category-7.jpg";
import category2 from "../../images/categories/category-2.jpg";
import category3 from "../../images/categories/category-3.jpg";
import category4 from "../../images/categories/category-4.jpg";
import "swiper/css/pagination";
// eslint-disable-next-line no-unused-vars
import { Navigation, Autoplay } from "swiper";
// import { bannerData } from "../../actions/BannerAction";
import { bannerData } from "../../actions/BannerAction";
// eslint-disable-next-line no-unused-vars
import {
  BrowserView,
  // MobileView,
  isBrowser,
  // isMobile,
} from "react-device-detect";

const FeaturedCategories = ({ banner, bannerData }) => {
  // useEffect(() => {
  //   if (!banner) {
  //     bannerData();
  //   }
  // }, [1]);
  return (
    <>
      {BrowserView && isBrowser ? (
        <div className="desktp-cad-v d-none d-lg-block id-none d-lg-block mg-thumbnail my-2">
          <div className="brand-section container-fluid">
            <div className="title-small text-muted text-left lead fw-bold bg-white py-5 py-md-3">
              Shop By Ocations Categories
            </div>
          </div>
          <div className="">
            <Swiper
              spaceBetween={30}
              slidesPerView={4}
              navigation={true}
              modules={[Navigation]}
              loop={true}
              observer={true}
              observeParents={true}
              breakpoints={{
                320: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                480: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
                540: {
                  slidesPerView: 4,
                  spaceBetween: 40,
                },
                770: {
                  slidesPerView: 4,
                  spaceBetween: 60,
                },
                1024: {
                  slidesPerView: 6,
                  spaceBetween: 80,
                },
                1200: {
                  slidesPerView: 7,
                  spaceBetween: 100,
                },
                1500: {
                  slidesPerView: 8,
                  spaceBetween: 100,
                },
              }}
            >
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="000"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category7}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">Must Haves</p>
                  {/* <h4 className="lead fw-bold">Premium Essentials</h4> */}
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category2}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">
                    Curated Selection
                  </p>
                  {/* <h4 className="lead fw-bold">Our Favourites</h4> */}
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category3}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">
                    Streetwear Basics
                  </p>
                  <h4 className="lead fw-bold">T-Shirts &amp; Shirts</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category4}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">
                    Waterproof &amp; Lightweight
                  </p>
                  <h4 className="lead fw-bold">Jackets &amp; Coats</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category7}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">Keep Warm</p>
                  <h4 className="lead fw-bold">Hats &amp; Beanies</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category2}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">20% Off</p>
                  <h4 className="lead fw-bold">Summer Sale</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category3}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">Just Arrived</p>
                  <h4 className="lead fw-bold">Latest Kicks</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category3}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">Just Arrived</p>
                  <h4 className="lead fw-bold">Latest Kicks</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div
                  className="me-xl-n4 me-xxl-n5"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <picture className="d-block mb-4 img-clip-shape-one">
                    <img
                      className="w-100"
                      title=""
                      src={category3}
                      alt="HTML Bootstrap Template by Pixel Rocket"
                    />
                  </picture>
                  <p className="title-small mb-2 text-muted">Just Arrived</p>
                  <h4 className="lead fw-bold">Latest Kicks</h4>
                  <a
                    href="./category.html"
                    className="btn btn-psuedo align-self-start"
                  >
                    Shop Now
                  </a>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
          <svg width="0" height="0">
            <defs>
              <clipPath id="svg-slanted-one" clipPathUnits="objectBoundingBox">
                <path d="M0.822,1 H0.016 a0.015,0.015,0,0,1,-0.016,-0.015 L0.158,0.015 A0.016,0.015,0,0,1,0.173,0 L0.984,0 a0.016,0.015,0,0,1,0.016,0.015 L0.837,0.985 A0.016,0.015,0,0,1,0.822,1"></path>
              </clipPath>
            </defs>
          </svg>
        </div>
      ) : (
        <div className="img-thumbnail my-2 d-lg-none mb-round-cad">
          <div className="brand-section container-fluid">
            <div className="title-small-mbw text-muted text-center lead  bg-white py-2 py-md-3">
              Shop By Ocations Categories
            </div>
          </div>
          <div className="">
            <Swiper
              spaceBetween={30}
              slidesPerView={3}
              navigation={true}
              modules={[Navigation]}
              // loop={true}
              // observer={true}
              // observeParents={true}
            >
              <SwiperSlide>
                <div className="me-xl-n4 me-xxl-n5">
                  <a href="./category.html" className="">
                    <picture className="d-block mb-2 img-clip-shape-one">
                      <img
                        className="w-100 rounded-circle"
                        title=""
                        src={category7}
                        alt="HTML Bootstrap Template by Pixel Rocket"
                      />
                    </picture>
                    <h4 className="round-title-btn">Must Haves</h4>
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="me-xl-n4 me-xxl-n5">
                  <a href="./category.html" className="">
                    <picture className="d-block mb-2 img-clip-shape-one">
                      <img
                        className="w-100 rounded-circle"
                        title=""
                        src={category2}
                        alt="HTML Bootstrap Template by Pixel Rocket"
                      />
                    </picture>
                    <h4 className="round-title-btn">Curated Selection</h4>
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="me-xl-n4 me-xxl-n5">
                  <a href="./category.html" className="">
                    <picture className="d-block mb-2 img-clip-shape-one">
                      <img
                        className="w-100 rounded-circle"
                        title=""
                        src={category3}
                        alt="HTML Bootstrap Template by Pixel Rocket"
                      />
                    </picture>
                    <h4 className="round-title-btn">Streetwear Basics</h4>
                  </a>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="me-xl-n4 me-xxl-n5">
                  <a href="./category.html" className="">
                    <picture className="d-block mb-2 img-clip-shape-one">
                      <img
                        className="w-100 rounded-circle"
                        title=""
                        src={category4}
                        alt="HTML Bootstrap Template by Pixel Rocket"
                      />
                    </picture>
                    <h4 className="round-title-btn">Waterproof Lightweight</h4>
                  </a>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
};

const mapStateToProps = (state) => ({
  banner: state.bannerReducer.banner,
});

const mapDispatchToProps = (dispatch) => ({
  bannerData: () => dispatch(bannerData()),
  // bannerData: (preferences) => dispatch(bannerData(preferences)),
});

export default connect(mapStateToProps, mapDispatchToProps)(FeaturedCategories);
