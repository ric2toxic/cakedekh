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

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// import ProductList from "./ProductList";
import "./ListPageBLoading.css";
// eslint-disable-next-line no-unused-vars
import category7 from "../../images/categories/category-7.jpg";

const ListPageBLoading = () => {
  return (
    <div className="row othrCad m-h-60">
      {/* <div className="w-15 float-start m-h-60">
        <div className="title-small text-muted text-center lead fw-bold bg-white py-5">
          <div className="productTileOthrLoader productTileOthrLoaderSmall w-100"></div>
          <div className="productTileOthrLoader productTileOthrLoaderSmall w-100"></div>
          <div className="productTileOthrLoader productTileOthrLoaderSmall w-100"></div>
        </div>
        <div className="w-100 text-center ">
          <div className="productTileOthrLoader w-100 py-3"></div>
        </div>
      </div> */}
      <div className="w-15 float-start m-h-60">
        <div className="title-small text-muted text-center lead fw-bold bg-white py-5">
          Shop By Ocations Categories
        </div>
        <div className="w-100 text-center ">
          <button className="btn btn-dark py-2 my-1">View All</button>
        </div>
      </div>
      <div className="w-85 float-end">
        <Swiper
          spaceBetween={30}
          slidesPerView={5}
          observer={true}
          observeParents={true}
          className="w-100"
        >
          <SwiperSlide>
            <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
              <div className="card-img position-relative pt-3 vh-29 ">
                <div className="card-loader w-100 cardLoaderTopMsg h-100 bg-othrcad">
                  &nbsp;
                </div>
              </div>
              <div className="card-body px-0">
                <div className="text-decoration-none link-cover">
                  <div className="productTileOthrLoader w-100"></div>
                </div>
                <small className="text-muted d-block">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </small>
                <p className="mt-2 mb-0 small">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
              <div className="card-img position-relative pt-3 vh-29 ">
                <div className="card-loader w-100 cardLoaderTopMsg h-100 bg-othrcad">
                  &nbsp;
                </div>
              </div>
              <div className="card-body px-0">
                <div className="text-decoration-none link-cover">
                  <div className="productTileOthrLoader w-100"></div>
                </div>
                <small className="text-muted d-block">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </small>
                <p className="mt-2 mb-0 small">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
              <div className="card-img position-relative pt-3 vh-29 ">
                <div className="card-loader w-100 cardLoaderTopMsg h-100 bg-othrcad">
                  &nbsp;
                </div>
              </div>
              <div className="card-body px-0">
                <div className="text-decoration-none link-cover">
                  <div className="productTileOthrLoader w-100"></div>
                </div>
                <small className="text-muted d-block">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </small>
                <p className="mt-2 mb-0 small">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
              <div className="card-img position-relative pt-3 vh-29 ">
                <div className="card-loader w-100 cardLoaderTopMsg h-100 bg-othrcad">
                  &nbsp;
                </div>
              </div>
              <div className="card-body px-0">
                <div className="text-decoration-none link-cover">
                  <div className="productTileOthrLoader w-100"></div>
                </div>
                <small className="text-muted d-block">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </small>
                <p className="mt-2 mb-0 small">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
              <div className="card-img position-relative pt-3 vh-29 ">
                <div className="card-loader w-100 cardLoaderTopMsg h-100 bg-othrcad">
                  &nbsp;
                </div>
              </div>
              <div className="card-body px-0">
                <div className="text-decoration-none link-cover">
                  <div className="productTileOthrLoader w-100"></div>
                </div>
                <small className="text-muted d-block">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </small>
                <p className="mt-2 mb-0 small">
                  <div className="productTileOthrLoader productTileOthrLoaderSmall w-80"></div>
                </p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default ListPageBLoading;
