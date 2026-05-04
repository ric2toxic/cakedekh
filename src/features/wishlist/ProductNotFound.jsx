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
import "./ProductNotFound.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// /./assets/images/products/product-4.jpg
import product1 from "../../images/banners/banner-sale.jpg";
import { Link } from "react-router-dom";
import { BASE_PATH } from "../../app/constants";

const ProductNotFound = (props) => {
  const { mssg } = props;

  return (
    <>
      <div className="row g-4">
        <div className="col-12 col-xl-12 position-relative">
          <picture className="position-relative z-index-10">
            <img
              className="w-100 rounded vh-50"
              src={product1}
              alt="HTML Bootstrap Template by Pixel Rocket"
            />
          </picture>
          <div className="position-absolute top-0 bottom-0 start-0 end-0 d-flex justify-content-center align-items-center z-index-20">
            <div className="py-6 px-5 px-lg-10 text-center w-100">
              <h2 className="display-1 mb-3 fw-bold text-white">
                <span className="text-outline-light">No Result</span> Found
              </h2>
              <p className="fs-5 fw-light text-white d-none d-md-block">
                {mssg}
              </p>
              <Link
                className="btn btn-psuedo text-white"
                to={`${BASE_PATH}`}
                role="button"
              >
                Add Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductNotFound;
