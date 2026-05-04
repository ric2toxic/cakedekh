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
import "./ProductList.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// /./assets/images/products/product-4.jpg
import product1 from "../../images/products/product-1.jpg";
import product2 from "../../images/products/product-2.jpg";
import product3 from "../../images/products/product-3.jpg";
import product4 from "../../images/products/product-4.jpg";
import product5 from "../../images/products/product-5.jpg";
import product6 from "../../images/products/product-6.jpg";
import product7 from "../../images/products/product-7.jpg";
import product8 from "../../images/products/product-8.jpg";

const ProductList = () => {
  return (
    <>
      <div className="row g-1">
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
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Air VaporMax 2021
              </a>
              <small className="text-muted d-block">4 colours, 10 sizes</small>
              <p className="mt-2 mb-0 small">
                <s className="text-muted">$329.99</s>{" "}
                <span className="text-danger">$198.66</span>
              </p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-success rounded-circle d-block me-1"></span>{" "}
                  New In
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
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike ZoomX Vaporfly
              </a>
              <small className="text-muted d-block">2 colours, 4 sizes</small>
              <p className="mt-2 mb-0 small">$275.45</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-secondary rounded-circle d-block me-1"></span>{" "}
                  Sold Out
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
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Blazer Mid &#x27;77
              </a>
              <small className="text-muted d-block">5 colours, 6 sizes</small>
              <p className="mt-2 mb-0 small text-muted">Sold Out</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges"></div>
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
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Air Force 1
              </a>
              <small className="text-muted d-block">6 colours, 9 sizes</small>
              <p className="mt-2 mb-0 small">$425.85</p>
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
                  src={product5}
                  alt=""
                />
              </picture>
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Air Max 90
              </a>
              <small className="text-muted d-block">4 colours, 10 sizes</small>
              <p className="mt-2 mb-0 small">
                <s className="text-muted">$196.99</s>{" "}
                <span className="text-danger">$98.66</span>
              </p>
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
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-success rounded-circle d-block me-1"></span>{" "}
                  New In
                </span>
              </div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product6}
                  alt=""
                />
              </picture>
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Glide FlyEase
              </a>
              <small className="text-muted d-block">1 colour</small>
              <p className="mt-2 mb-0 small">
                <s className="text-muted">$329.99</s>{" "}
                <span className="text-danger">$198.66</span>
              </p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges"></div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product7}
                  alt=""
                />
              </picture>
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Zoom Freak
              </a>
              <small className="text-muted d-block">2 colours, 2 sizes</small>
              <p className="mt-2 mb-0 small">$444.99</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-success rounded-circle d-block me-1"></span>{" "}
                  New In
                </span>
              </div>
              <span className="position-absolute top-0 end-0 p-2 z-index-20 text-muted">
                <i className="ri-heart-line"></i>
              </span>
              <picture className="position-relative overflow-hidden d-block bg-light">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src={product8}
                  alt=""
                />
              </picture>
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Air Pegasus
              </a>
              <small className="text-muted d-block">3 colours, 10 sizes</small>
              <p className="mt-2 mb-0 small">$178.99</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-sm-6 col-lg-4">
          <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
            <div className="card-img position-relative">
              <div className="card-badges">
                <span className="badge badge-card">
                  <span className="f-w-2 f-h-2 bg-success rounded-circle d-block me-1"></span>{" "}
                  New In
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
              <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                <button className="btn btn-quick-add">
                  <i className="ri-add-line me-2"></i> Quick Add
                </button>
              </div>
            </div>
            <div className="card-body px-0">
              <a
                className="text-decoration-none link-cover"
                href="./product.html"
              >
                Nike Air Jordans
              </a>
              <small className="text-muted d-block">3 colours, 10 sizes</small>
              <p className="mt-2 mb-0 small">$154.99</p>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex flex-column f-w-44 mx-auto my-5 text-center">
        <small className="text-muted">Showing 9 of 121 products</small>
        <div className="progress f-h-1 mt-3">
          <div
            className="progress-bar bg-dark proList-progress-bar-bg-dark-width"
            role="progressbar"
            aria-valuenow="25"
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
        <a
          href="#"
          className="btn btn-outline-dark btn-sm mt-5 align-self-center py-3 px-4 border-2"
        >
          Load More
        </a>
      </div>
    </>
  );
};

export default ProductList;
