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
import ProductListLoader from "./ProductListLoader";
import ProductListPaginationLoader from "./ProductListPaginationLoader";
import { Link } from "react-router-dom";
import { BASE_PATH } from "../../app/constants";
import {
  BrowserView,
  //   MobileView,
  isBrowser,
  //   isMobile,
} from "react-device-detect";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// /./assets/images/products/product-4.jpg
// import product1 from "../../images/products/product-1.jpg";

const ProductList = (props) => {
  const { loading, products, productTotal, paginationData } = props;
  const [pageProgress, setPageProgress] = useState("25");

  useEffect(() => {
    if (products.length > 0 && productTotal > 0) {
      let division = Math.floor((products.length / productTotal) * 100);
      setPageProgress(division);
    }
  }, [products, productTotal]);

  function createMarkup(html) {
    return { __html: html };
  }

  // console.log(props.categories);
  return (
    <>
      <div className={BrowserView && isBrowser ? "row g-4" : "row g-2"}>
        {products.map((value, key) => (
          <div key={key} className="col-6 col-sm-6 col-lg-2">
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
                <picture className="position-relative overflow-hidden d-block bg-light productImgHeight mx-auto text-center imageCenter">
                  <img
                    className="img-fluid position-relative z-index-10 imageCenterimg"
                    title=""
                    src={value.image}
                    alt=""
                  />
                </picture>
                <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                  <button className="btn btn-quick-add plQAddBtn">
                    <i className="ri-add-line me-2"></i> Quick Add
                  </button>
                </div>
              </div>
              <div className="card-body px-0">
                <Link
                  className="text-decoration-none link-cover textListOthrLgDot"
                  to={`${BASE_PATH}${value.href}`}
                >
                  {value.full_name}
                </Link>
                <small className="text-muted d-block textListOthrLgDot">
                  {value.short_set_description
                    ? value.short_set_description
                    : ""}
                </small>
                <p className="mt-2 mb-0 small">
                  {value.special ? (
                    <>
                      <s
                        class="text-muted"
                        dangerouslySetInnerHTML={createMarkup(value.price)}
                      />{" "}
                      <span
                        class="text-danger fw-bold"
                        dangerouslySetInnerHTML={createMarkup(value.special)}
                      />
                    </>
                  ) : (
                    <span
                      className="text-muted fw-bold"
                      dangerouslySetInnerHTML={createMarkup(value.price)}
                    />
                  )}

                  {""}
                </p>
              </div>
            </div>
          </div>
        ))}
        {/* <div key="009999" className="col-6 col-sm-6 col-lg-4">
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
              <picture className="position-relative overflow-hidden d-block bg-light productImgHeight">
                <img
                  className="w-100 img-fluid position-relative z-index-10"
                  title=""
                  src="https://d36qiqd7gl7e25.cloudfront.net/img/dw=203,dh=328,q=90/catalog/4L4A5673.jpg"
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
              <Link
                className="text-decoration-none link-cover textListOthrLgDot"
                to=""
              >
                ""
              </Link>
              <small className="text-muted d-block">""</small>
              <p className="mt-2 mb-0 small">
                <span className="text-muted">ddfdf</span>
              </p>
            </div>
          </div>
        </div> */}
        {loading ? (
          <ProductListLoader showBox={BrowserView && isBrowser ? 6 : 4} />
        ) : null}
      </div>
      {loading ? (
        <ProductListPaginationLoader />
      ) : (
        <div className="d-flex flex-column f-w-52 mx-auto my-2 text-center">
          <small className="text-muted">
            Showing {products.length} of {productTotal} products
          </small>
          <div className="progress f-h-1 mt-3">
            <div
              className="progress-bar bg-dark proList-progress-bar-bg-dark-width"
              role="progressbar"
              aria-valuenow={pageProgress}
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
          {products.length < productTotal ? (
            <div
              className="btn btn-outline-dark btn-sm mt-3 align-self-center py-3 px-4 border-2"
              onClick={() => paginationData()}
            >
              Load More
            </div>
          ) : null}
        </div>
      )}
    </>
  );
};

export default ProductList;
