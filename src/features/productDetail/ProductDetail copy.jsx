/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/anchor-is-valid */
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
import {
  BrowserView,
  // MobileView,
  isBrowser,
  // isMobile,
} from "react-device-detect";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper";
// import { connect } from "react-redux";
// import { bindActionCreators } from "redux";
// import { useDispatch } from "react-redux";
// import custom from "../../app/custom";
import Header from "../header/Header";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import ProductImage1 from "../../images/products/product-page-1.jpeg";
import ProductImage2 from "../../images/products/product-page-2.jpeg";
import ProductImage3 from "../../images/products/product-page-3.jpeg";
import ProductImage4 from "../../images/products/product-page-4.jpeg";

import ProductThumbImage1 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage2 from "../../images/products/product-page-thumb-2.jpeg";
import ProductThumbImage3 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage4 from "../../images/products/product-page-thumb-2.jpeg";

import "./ProductDetail.css";

import Footer from "../footer/Footer";

const ProductDetail = (props) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  return (
    <div>
      <Header />
      <section class="mt-0 ">
        <div class="bg-dark py-6">
          <div class="container-fluid">
            <nav class="m-0" aria-label="breadcrumb">
              <ol class="breadcrumb m-0">
                <li class="breadcrumb-item breadcrumb-light">
                  <a href="#">Home</a>
                </li>
                <li class="breadcrumb-item breadcrumb-light">
                  <a href="#">T-Shirts</a>
                </li>
                <li
                  class="breadcrumb-item  breadcrumb-light active"
                  aria-current="page"
                >
                  Osaka Japan Mens T-Shirt
                </li>
              </ol>
            </nav>{" "}
          </div>
        </div>

        <div class="container-fluid mt-5">
          <div class="row g-9 proDetailImg" data-sticky-container>
            <div class="col-12 col-md-6 col-xl-7">
              <div class="row g-3">
                <Swiper
                  style={{
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                  }}
                  loop={true}
                  spaceBetween={10}
                  navigation={true}
                  thumbs={{ swiper: thumbsSwiper }}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper2 proDetailSwiper"
                >
                  <SwiperSlide>
                    <img src={ProductImage1} />
                  </SwiperSlide>
                  {/* <SwiperSlide>
                    <img src={ProductImage2} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage3} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage4} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage1} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage2} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage3} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage4} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage1} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductImage2} />
                  </SwiperSlide> */}
                </Swiper>
                {/* <Swiper
                  onSwiper={setThumbsSwiper}
                  loop={true}
                  spaceBetween={10}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper proDetailSwiperSwipe"
                >
                  <SwiperSlide>
                    <img src={ProductThumbImage1} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage2} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage3} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage4} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage1} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage2} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage3} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage4} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage1} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage2} />
                  </SwiperSlide>
                </Swiper> */}
              </div>
            </div>
            <div class="col-12 col-md-6 col-lg-5">
              <div class="sticky-top top-5">
                <div class="pb-3" data-aos="fade-in">
                  <div class="d-flex align-items-center mb-3">
                    <p class="small fw-bolder text-uppercase tracking-wider text-muted m-0 me-4">
                      KiiKii
                    </p>
                    <div
                      class="d-flex justify-content-start align-items-center disable-child-pointer cursor-pointer"
                      data-pixr-scrollto
                      data-target=".reviews"
                    >
                      <div class="rating position-relative d-table">
                        <div class="position-absolute stars">
                          <i class="ri-star-fill text-dark mr-1"></i>
                          <i class="ri-star-fill text-dark mr-1"></i>
                          <i class="ri-star-fill text-dark mr-1"></i>
                          <i class="ri-star-fill text-dark mr-1"></i>
                          <i class="ri-star-fill text-dark mr-1"></i>
                        </div>
                        <div class="stars">
                          <i class="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i class="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i class="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i class="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i class="ri-star-fill mr-1 text-muted opacity-25"></i>
                        </div>
                      </div>{" "}
                      <small class="text-muted d-inline-block ms-2 fs-bolder">
                        (105 reviews)
                      </small>
                    </div>
                  </div>

                  <h1 class="mb-1 fs-2 fw-bold">
                    Kiikii Osaka Japan Mens T-Shirt Limited Edition
                  </h1>
                  <div class="d-flex justify-content-between align-items-center">
                    <p class="fs-4 m-0">$34.99</p>
                  </div>
                  <div class="mb-3">
                    <small class="text-uppercase pt-4 d-block fw-bolder text-muted">
                      Available Designs :
                    </small>
                    <div class="mt-4 d-flex justify-content-start flex-wrap align-items-start">
                      <picture class="me-2">
                        <img
                          class="f-w-24 p-2 bg-light border-bottom border-dark border-2 cursor-pointer"
                          src={ProductThumbImage1}
                          alt="HTML"
                        />
                      </picture>
                      <picture>
                        <img
                          class="f-w-24 p-2 bg-light cursor-pointer"
                          src={ProductThumbImage2}
                          alt="HTML"
                        />
                      </picture>
                    </div>
                  </div>
                  <button class="btn btn-dark w-100 mt-4 mb-0 hover-lift-sm hover-boxshadow">
                    Add To Shopping Bag
                  </button>

                  <div class="my-5">
                    <div class="row">
                      <div class="col-12 col-md-4">
                        <div class="text-center px-2">
                          <i class="ri-24-hours-line ri-2x"></i>
                          <small class="d-block mt-1">Next-day Delivery</small>
                        </div>
                      </div>
                      <div class="col-12 col-md-4">
                        <div class="text-center px-2">
                          <i class="ri-secure-payment-line ri-2x"></i>
                          <small class="d-block mt-1">Secure Checkout</small>
                        </div>
                      </div>
                      <div class="col-12 col-md-4">
                        <div class="text-center px-2">
                          <i class="ri-service-line ri-2x"></i>
                          <small class="d-block mt-1">Free Returns</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
              </div>
            </div>
          </div>
          <div class="row g-9">
            <div class="col-12 col-md-12 col-lg-12">
              <div class="sticky-top top-5">
                <div class="pb-3">
                  <div class="accordion" id="accordionProduct">
                    <div class="accordion-item">
                      <h2 class="accordion-header" id="headingOne">
                        <button
                          class="accordion-button"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapseOne"
                          aria-expanded="true"
                          aria-controls="collapseOne"
                        >
                          Product Details
                        </button>
                      </h2>
                      <div
                        id="collapseOne"
                        class="accordion-collapse collapse show"
                        aria-labelledby="headingOne"
                        data-bs-parent="#accordionProduct"
                      >
                        <div class="accordion-body">
                          <p class="m-0">
                            Made from 100% organic cotton, The Kiikii Osaka
                            Japan T-Shirt was created with everyday use in mind.
                            It features printed graphics and heavyweight fabric
                            for maximum comfort and lifespan.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="accordion-item">
                      <h2 class="accordion-header" id="headingTwo">
                        <button
                          class="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapseTwo"
                          aria-expanded="false"
                          aria-controls="collapseTwo"
                        >
                          Details & Care
                        </button>
                      </h2>
                      <div
                        id="collapseTwo"
                        class="accordion-collapse collapse"
                        aria-labelledby="headingTwo"
                        data-bs-parent="#accordionProduct"
                      >
                        <div class="accordion-body">
                          <ul class="list-group list-group-flush">
                            <li class="list-group-item d-flex border-0 row g-0 px-0">
                              <span class="col-4 fw-bolder">Composition</span>
                              <span class="col-7 offset-1">
                                98% Cotton, 2% elastane
                              </span>
                            </li>
                            <li class="list-group-item d-flex border-0 row g-0 px-0">
                              <span class="col-4 fw-bolder">Care</span>
                              <span class="col-7 offset-1">
                                Professional dry clean only. Do not bleach. Do
                                not iron.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div class="accordion-item">
                      <h2 class="accordion-header" id="headingThree">
                        <button
                          class="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapseThree"
                          aria-expanded="false"
                          aria-controls="collapseThree"
                        >
                          Delivery & Returns
                        </button>
                      </h2>
                      <div
                        id="collapseThree"
                        class="accordion-collapse collapse"
                        aria-labelledby="headingThree"
                        data-bs-parent="#accordionProduct"
                      >
                        <div class="accordion-body">
                          <ul class="list-group list-group-flush">
                            <li class="list-group-item d-flex border-0 row g-0 px-0">
                              <span class="col-4 fw-bolder">Delivery</span>
                              <span class="col-7 offset-1">
                                Standard delivery free for orders over $99. Next
                                day delivery $9.99
                              </span>
                            </li>
                            <li class="list-group-item d-flex border-0 row g-0 px-0">
                              <span class="col-4 fw-bolder">Returns</span>
                              <span class="col-7 offset-1">
                                30 day return period. See our{" "}
                                <a class="text-link-border" href="#">
                                  terms & conditions.
                                </a>
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ProductDetail;
