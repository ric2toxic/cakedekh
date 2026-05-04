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

// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// import ProductList from "./ProductList";
import "./ListPage.css";
import product1 from "../../images/products/product-1.jpg";
import product2 from "../../images/products/product-2.jpg";
import product3 from "../../images/products/product-3.jpg";
import product4 from "../../images/products/product-4.jpg";

const ListPage = () => {
  return (
    <>
      <div className="w-100">
        <div className="w-65 float-start">
          <h1 className="fw-bold fs-3 mb-2 textListOthrDot">New Releases</h1>
        </div>
        <div className="w-35 float-end">
          <button className="btn btn-dark py-2 my-1">View All</button>
        </div>
      </div>
      <div className="row w-100 g-2">
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-danger rounded-circle d-block me-1"></span>{" "}
                  Sale
                </span>
              </div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product1}
                  alt=""
                />
              </picture>
            </div>
            <div className="card-body px-0">
              <div className="text-decoration-none link-cover textListOthrDot">
                Nike Air VaporMax 2021
              </div>
              <p className="mt-2 mb-0 small">$198.66</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-danger rounded-circle d-block me-1"></span>{" "}
                  Sale
                </span>
              </div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product2}
                  alt=""
                />
              </picture>
            </div>
            <div className="card-body px-0">
              <div className="text-decoration-none link-cover textListOthrDot">
                Nike Air VaporMax 2021
              </div>
              <p className="mt-2 mb-0 small">$198.66</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-danger rounded-circle d-block me-1"></span>{" "}
                  Sale
                </span>
              </div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product3}
                  alt=""
                />
              </picture>
            </div>
            <div className="card-body px-0">
              <div className="text-decoration-none link-cover textListOthrDot">
                Nike Air VaporMax 2021
              </div>
              <p className="mt-2 mb-0 small">$198.66</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-danger rounded-circle d-block me-1"></span>{" "}
                  Sale
                </span>
              </div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product4}
                  alt=""
                />
              </picture>
            </div>
            <div className="card-body px-0">
              <div className="text-decoration-none link-cover textListOthrDot">
                Nike Air VaporMax 2021
              </div>
              <p className="mt-2 mb-0 small">$198.66</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListPage;
