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
import "./Banner.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// eslint-disable-next-line no-unused-vars
import banner1 from "../../images/banners/banner-1.jpg";
import banner2 from "../../images/banners/banner-2.jpg";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper";
// import { bannerData } from "../../actions/BannerAction";
import { bannerData } from "../../actions/BannerAction";
const Banner = ({ banner, bannerData }) => {
  useEffect(() => {
    if (!banner) {
      bannerData();
    }
  }, [1]);
  return (
    <section className="banerHeight vh-lg-60 container-fluid rounded overflow-hidden">
      <div className="swiper-container overflow-hidden rounded h-100 bg-light">
        <div className="swiper-wrapper">
          <Swiper
            // spaceBetween={10}
            slidesPerView={1}
            // onSlideChange={() => console.log("slide change")}
            // onSwiper={(swiper) => console.log(swiper)}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            centeredSlides={true}
            autoplay={{
              delay: 1500,
              disableOnInteraction: false,
            }}
            loop={true}
            modules={[Pagination, Autoplay]}
          >
            <SwiperSlide>
              <div className="swiper-slide position-relative h-100 w-100">
                <div className="w-100 h-100 overflow-hidden position-absolute z-index-1 top-0 start-0 end-0 bottom-0">
                  <div
                    className="w-100 h-100 bg-img-cover bg-pos-center-center overflow-hidden"
                    data-swiper-parallax="-100"
                    style={{
                      willChange: "transform",
                      backgroundImage: `url(${banner1})`,
                    }}
                  ></div>
                </div>
                <div className="container position-relative z-index-10 d-flex h-100 align-items-start flex-column justify-content-center">
                  <p
                    className="title-small text-white opacity-75 mb-0"
                    data-swiper-parallax="-100"
                  >
                    Everything You Need
                  </p>
                  <h2
                    className="display-3 tracking-wide fw-bold text-uppercase tracking-wide text-white"
                    data-swiper-parallax="100"
                  >
                    <span className="text-outline-light">Summer</span>{" "}
                    Essentials
                  </h2>
                  <div data-swiper-parallax-y="-25">
                    <a
                      href="./category.html"
                      className="btn btn-psuedo text-white"
                      role="button"
                    >
                      Shop New Arrivals
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="swiper-slide position-relative h-100 w-100">
                <div className="w-100 h-100 overflow-hidden position-absolute z-index-1 top-0 start-0 end-0 bottom-0">
                  <div
                    className="w-100 h-100 bg-img-cover bg-pos-center-center overflow-hidden"
                    data-swiper-parallax="-100"
                    style={{
                      willChange: "transform",
                      backgroundImage: `url(${banner2})`,
                    }}
                  ></div>
                </div>
                <div className="container position-relative z-index-10 d-flex h-100 align-items-start flex-column justify-content-center">
                  <p
                    className="title-small text-white opacity-75 mb-0"
                    data-swiper-parallax="-100"
                  >
                    Spring Collection
                  </p>
                  <h2
                    className="display-3 tracking-wide fw-bold text-uppercase tracking-wide text-white"
                    data-swiper-parallax="100"
                  >
                    Adidas <span className="text-outline-light">SS21</span>
                  </h2>
                  <div data-swiper-parallax-y="-25">
                    <a
                      href="./category.html"
                      className="btn btn-psuedo text-white"
                      role="button"
                    >
                      Shop Latest Adidas
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
};

const mapStateToProps = (state) => ({
  banner: state.bannerReducer.banner,
});

const mapDispatchToProps = (dispatch) => ({
  bannerData: () => dispatch(bannerData()),
  // bannerData: (preferences) => dispatch(bannerData(preferences)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Banner);
