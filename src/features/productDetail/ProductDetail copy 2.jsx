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
import Header from "../header/Header";
import "./ProductDetail.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../footer/Footer";
import ProductImage from "./ProductImage";
import ProductImageMobile from "./ProductImageMobile";

import ProductThumbImage1 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage2 from "../../images/products/product-page-thumb-2.jpeg";

const ProductDetail = (props) => {
  // const [thumbsSwiper, setThumbsSwiper] = useState(null);
  // useEffect(() => {
  //   console.log(props.categories);
  // }, [props.categories]);
  // console.log(props.categories);
  // productImgCount<4?setProductSlideshowImgCount(productImgCount);
  useEffect(() => {
    AOS.init();
  }, [1]);

  return (
    <div>
      <Header />
      <section className="mt-0 ">
        <div className="bg-dark py-6">
          <div className="container-fluid">
            <nav className="m-0" aria-label="breadcrumb">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item breadcrumb-light">
                  <a href="#">Home</a>
                </li>
                <li className="breadcrumb-item breadcrumb-light">
                  <a href="#">T-Shirts</a>
                </li>
                <li
                  className="breadcrumb-item  breadcrumb-light active"
                  aria-current="page"
                >
                  Osaka Japan Mens T-Shirt
                </li>
              </ol>
            </nav>{" "}
          </div>
        </div>

        <div className="container-fluid mt-5">
          <div className="row proDetailImg">
            <div className="col-12 col-md-6 col-xl-7">
              {BrowserView && isBrowser ? (
                <ProductImage />
              ) : (
                <ProductImageMobile />
              )}
            </div>
            <div
              className={
                BrowserView && isBrowser
                  ? "col-12 col-md-6 col-lg-5"
                  : "col-12 col-md-6 col-lg-5 mt-0"
              }
            >
              <div className="sticky-top top-5">
                <div className="pb-3" data-aos="fade-in">
                  <div className="d-flex align-items-center mb-3">
                    <p className="small fw-bolder text-uppercase tracking-wider text-muted m-0 me-4">
                      KiiKii
                    </p>
                    <div
                      className="d-flex justify-content-start align-items-center disable-child-pointer cursor-pointer"
                      data-pixr-scrollto
                      data-target=".reviews"
                    >
                      <div className="rating position-relative d-table">
                        <div className="position-absolute stars">
                          <i className="ri-star-fill text-dark mr-1"></i>
                          <i className="ri-star-fill text-dark mr-1"></i>
                          <i className="ri-star-fill text-dark mr-1"></i>
                          <i className="ri-star-fill text-dark mr-1"></i>
                          <i className="ri-star-fill text-dark mr-1"></i>
                        </div>
                        <div className="stars">
                          <i className="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i className="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i className="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i className="ri-star-fill mr-1 text-muted opacity-25"></i>
                          <i className="ri-star-fill mr-1 text-muted opacity-25"></i>
                        </div>
                      </div>{" "}
                      <small className="text-muted d-inline-block ms-2 fs-bolder">
                        (105 reviews)
                      </small>
                    </div>
                  </div>

                  <h1 className="mb-1 fs-2 fw-bold">
                    Kiikii Osaka Japan Mens T-Shirt Limited Edition
                  </h1>
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="fs-4 m-0">$34.99</p>
                  </div>

                  <div className="mb-3 mt-2 border-top">
                    <small className="text-uppercase pt-4 d-block fw-bolder text-muted">
                      Available Designs :
                    </small>
                    <div className="mt-4 d-flex justify-content-start flex-wrap align-items-start">
                      <picture className="me-2">
                        <img
                          className="f-w-24 p-2 bg-light border-bottom border-dark border-2 cursor-pointer"
                          src={ProductThumbImage1}
                          alt="HTML"
                        />
                      </picture>
                      <picture>
                        <img
                          className="f-w-24 p-2 bg-light cursor-pointer"
                          src={ProductThumbImage2}
                          alt="HTML"
                        />
                      </picture>
                    </div>
                  </div>
                  <button className="btn btn-dark w-100 mt-4 mb-0 hover-lift-sm hover-boxshadow">
                    Add To Shopping Bag
                  </button>

                  <div className="my-5">
                    <div className="row">
                      <div className="col-12 col-md-4">
                        <div className="text-center px-2">
                          <i className="ri-24-hours-line ri-2x"></i>
                          <small className="d-block mt-1">
                            Next-day Delivery
                          </small>
                        </div>
                      </div>
                      <div className="col-12 col-md-4">
                        <div className="text-center px-2">
                          <i className="ri-secure-payment-line ri-2x"></i>
                          <small className="d-block mt-1">
                            Secure Checkout
                          </small>
                        </div>
                      </div>
                      <div className="col-12 col-md-4">
                        <div className="text-center px-2">
                          <i className="ri-service-line ri-2x"></i>
                          <small className="d-block mt-1">Free Returns</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
              </div>
            </div>
          </div>
          {/* <div className="row g-9">
            <div className="col-12 col-md-12 col-lg-12">
              <div id="testing"></div>
            </div>
          </div> */}

          <div className="row g-9">
            <div className="col-12 col-md-12 col-lg-12">
              <div className="sticky-top top-5 border-top">
                <div className="pb-3">
                  <div className="accordion" id="accordionProduct">
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingOne">
                        <button
                          className="accordion-button"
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
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingOne"
                        data-bs-parent="#accordionProduct"
                      >
                        <div className="accordion-body">
                          <p className="m-0">
                            Made from 100% organic cotton, The Kiikii Osaka
                            Japan T-Shirt was created with everyday use in mind.
                            It features printed graphics and heavyweight fabric
                            for maximum comfort and lifespan.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingTwo">
                        <button
                          className="accordion-button collapsed"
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
                        className="accordion-collapse collapse"
                        aria-labelledby="headingTwo"
                        data-bs-parent="#accordionProduct"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item d-flex border-0 row g-0 px-0">
                              <span className="col-4 fw-bolder">
                                Composition
                              </span>
                              <span className="col-7 offset-1">
                                98% Cotton, 2% elastane
                              </span>
                            </li>
                            <li className="list-group-item d-flex border-0 row g-0 px-0">
                              <span className="col-4 fw-bolder">Care</span>
                              <span className="col-7 offset-1">
                                Professional dry clean only. Do not bleach. Do
                                not iron.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingThree">
                        <button
                          className="accordion-button collapsed"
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
                        className="accordion-collapse collapse"
                        aria-labelledby="headingThree"
                        data-bs-parent="#accordionProduct"
                      >
                        <div className="accordion-body">
                          <ul className="list-group list-group-flush">
                            <li className="list-group-item d-flex border-0 row g-0 px-0">
                              <span className="col-4 fw-bolder">Delivery</span>
                              <span className="col-7 offset-1">
                                Standard delivery free for orders over $99. Next
                                day delivery $9.99
                              </span>
                            </li>
                            <li className="list-group-item d-flex border-0 row g-0 px-0">
                              <span className="col-4 fw-bolder">Returns</span>
                              <span className="col-7 offset-1">
                                30 day return period. See our{" "}
                                <a className="text-link-border" href="#">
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
