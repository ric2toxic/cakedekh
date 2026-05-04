/* eslint-disable no-script-url */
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
// import {
//   BrowserView,
//   //   MobileView,
//   isBrowser,
//   //   isMobile,
// } from "react-device-detect";
import "./ProductListLoader.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// /./assets/images/products/product-4.jpg

// eslint-disable-next-line no-unused-vars
import product1 from "../../images/products/product-1.jpg";

const ProductListLoader = () => {
  return (
    <>
      {/* loder element  */}
      {/* <div style="background: rgb(243, 243, 243); height: 260px; position: relative; overflow: hidden; width: 220px; float: left; margin-left: 20px; margin-top: 20px;"><div style="background: rgb(255, 255, 255); margin: 16px; width: 100%;"></div><div style="background: rgb(255, 255, 255); margin: 12px 16px; height: 16px;"></div><div style="background: rgb(255, 255, 255); margin: 12px 16px; height: 16px;"></div><div style="background: rgb(255, 255, 255); margin: 12px 16px; height: 16px;"></div><div style="position: absolute; bottom: 8px; width: 82%; height: 36px;"></div></div> */}

      {/* <div class="product loadbar"></div> */}
      <div className="row g-4">
        <div key="1" className="col-6 col-sm-6 col-lg-4 productListContainer">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative h-100">
              <div className="position-relative overflow-hidden d-block bg-light h-100">
                <div className="h-100"></div>
              </div>
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <div className="productQuickAddLoader">
                  <span className="card-loader w-100 productQuickAddCardLoader"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div key="2" className="col-6 col-sm-6 col-lg-4 productListContainer">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative h-100">
              <div className="position-relative overflow-hidden d-block bg-light h-100">
                <div className="h-100"></div>
              </div>
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <div className="productQuickAddLoader">
                  <span className="card-loader w-100 productQuickAddCardLoader"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductListLoader;
