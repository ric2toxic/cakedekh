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
import Helmet from "react-helmet";
import $ from "jquery";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import { withLastLocation } from "react-router-last-location";
import Header from "../header/Header";
import "./ProductDetail.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../footer/Footer";
import ProductImage from "./ProductImage";
import ProductImageMobile from "./ProductImageMobile";
import { useDispatch } from "react-redux";
import { BASE_PATH } from "../../app/constants";

import { productDetail } from "../../api/ProductDetailApi";

import ProductThumbImage1 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage2 from "../../images/products/product-page-thumb-2.jpeg";

import {
  ProductSuccess,
  ProductError,
} from "../../actions/ProductDetailAction";
import { Breadcrumb } from "react-bootstrap";

const ProductDetail = (props) => {
  const { match } = props;
  const dispatch = useDispatch();
  const [productImages, setProductImages] = useState([]);
  const [productID, setProductID] = useState(0);
  const [selectedSamePrd, setSelectedSamePrd] = useState([]);
  const [samePrd, setSamePrd] = useState([]);
  const productDetailDataFunc = async (search_filter, filter_data) => {
    try {
      const result = await productDetail(props.match.params.product_id);
      dispatch(ProductSuccess(result));

      // related_productData(
      //         self.props.match.params.product_id,
      //         data.seller_id
      //       )
      // setLoading(false);
    } catch (err) {
      // setLoading(false);
      dispatch(ProductError(err));
    }
  };
  // useEffect(() => {
  //   AOS.init();
  // }, [productID]);

  useEffect(() => {
    if (typeof props.product_detail.same_products !== "undefined") {
      setSamePrd(props.product_detail.same_products);
      if (
        typeof props.product_detail.same_products[productID] !== "undefined"
      ) {
        setSelectedSamePrd(props.product_detail.same_products[productID]);
      }
    }
  }, [productID, props.product_detail.same_products]);
  useEffect(() => {
    if (
      !props.product_detail_id &&
      props.product_detail_id !== props.match.params.product_id
    ) {
      productDetailDataFunc(props.match.params.product_id);
    }
  }, [1]);

  useEffect(() => {
    // console.log(props.product_detail.images);
    if (props.product_detail) {
      if (props.product_detail.images.length > 0) {
        setProductImages(props.product_detail.images);
      }
      setProductID(props.product_detail.product_id);
    }
  }, [props.product_detail]);

  function createMarkup(html) {
    return { __html: html };
  }

  const changeSameProduct = (product_id) => {
    setProductID(product_id);
  };

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{props.product_detail.meta_title}</title>
        <meta
          name="description"
          content={props.product_detail.meta_description}
        />
        <meta name="keywords" content={props.product_detail.meta_keywords} />
      </Helmet>
      <Header />

      <section
        className={BrowserView && isBrowser ? "mt-0" : "mt-0 sticky-banner"}
      >
        {BrowserView && isBrowser ? (
          <div className="bg-dark py-6">
            <div className="container-fluid ">
              <nav className="m-0" aria-label="breadcrumb">
                <ol className="breadcrumb m-0">
                  {props.product_detail && props.product_detail.breadcrumbs
                    ? props.product_detail.breadcrumbs.map(
                        (value, breadcrumbKey) => (
                          <li
                            key={breadcrumbKey}
                            className="breadcrumb-item breadcrumb-light"
                          >
                            <Link
                              to={
                                value.href !== "/"
                                  ? `${BASE_PATH}${value.href}`
                                  : `${BASE_PATH}`
                              }
                            >
                              {value.text}
                            </Link>
                          </li>
                        )
                      )
                    : null}
                  <li
                    className="breadcrumb-item  breadcrumb-light active"
                    aria-current="page"
                  >
                    {props.product_detail && props.product_detail.name
                      ? props.product_detail.name
                      : ""}
                  </li>
                </ol>
              </nav>{" "}
            </div>
          </div>
        ) : null}

        <div className="container-fluid mt-5">
          <div className="row g-0 proDetailImg">
            <div className="col-12 col-md-6 col-xl-7">
              {BrowserView && isBrowser ? (
                <ProductImage productImages={productImages} />
              ) : (
                <ProductImageMobile productImages={productImages} />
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
                      Rating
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
                    {props.product_detail && props.product_detail.heading_title
                      ? props.product_detail.heading_title
                      : ""}
                  </h1>
                  <div className="d-flex justify-content-between align-items-center">
                    <p className="fs-4 m-0">
                      {selectedSamePrd &&
                      Object.keys(selectedSamePrd).length > 0 &&
                      selectedSamePrd.special ? (
                        <>
                          <s
                            className="text-muted"
                            dangerouslySetInnerHTML={createMarkup(
                              selectedSamePrd.price
                            )}
                          />{" "}
                          <span
                            className="text-danger fw-bold"
                            dangerouslySetInnerHTML={createMarkup(
                              selectedSamePrd.special
                            )}
                          />
                        </>
                      ) : (
                        <span
                          dangerouslySetInnerHTML={createMarkup(
                            selectedSamePrd.price
                          )}
                        />
                      )}
                    </p>
                  </div>
                  {samePrd && Object.keys(samePrd).length > 0 ? (
                    <div className="mb-3 mt-2 border-top">
                      <small className="text-uppercase pt-4 d-block fw-bolder text-muted">
                        Select Weight :
                        {`${samePrd[productID].weight} ${samePrd[productID].weight_title}`}{" "}
                      </small>
                      <div className="mt-4 d-flex justify-content-start flex-wrap align-items-start">
                        {Object.keys(samePrd).map((wVal, wKey) => (
                          <div
                            key={wKey}
                            className="me-2"
                            onClick={() => changeSameProduct(wVal)}
                          >
                            <div
                              className={
                                Number(wVal) === Number(productID)
                                  ? "f-w-24 p-2 bg-light cursor-pointer border-bottom border-dark border-2"
                                  : "f-w-24 p-2 bg-light cursor-pointer"
                              }
                            >
                              {`${samePrd[wVal].weight} ${samePrd[wVal].weight_unit}`}{" "}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  <div className="border-top mt-4 mb-3 product-option">
                    <small className="text-uppercase pt-4 d-block fw-bolder">
                      <span className="text-muted">Cake Message</span> :{" "}
                    </small>
                    <div className="mt-4 d-flex justify-content-start flex-wrap align-items-start">
                      <div className="col-12">
                        <div className="form-group">
                          <input
                            type="text"
                            className="form-control"
                            id="address"
                            placeholder="Name or Other Message"
                            required=""
                          />
                        </div>
                      </div>{" "}
                    </div>
                  </div>

                  <button className="btn btn-dark w-100 mt-4 mb-0 hover-lift-sm hover-boxshadow">
                    Add For Bake
                  </button>

                  <div className="my-5">
                    <div className="row g-0">
                      <div className="col-12 col-md-4">
                        <div className="text-center px-2">
                          <i className="ri-time-line ri-2x"></i>
                          <small className="d-block mt-1">
                            On Time Delivery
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
                          <small className="d-block mt-1">
                            Resolve Problem
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
              </div>
            </div>
          </div>
          <div className="row g-0">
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
                          Product Description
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
                                At our bakery, we take great care to maintain
                                the highest standards of hygiene to ensure the
                                safety of our customers. We use only the finest
                                and freshest ingredients to make our cakes,
                                which are baked to perfection to ensure a
                                delicious and satisfying taste. Our team is
                                committed to providing you with the best cake
                                experience possible, and we take pride in the
                                quality of our products.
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
                                The delivery service of this website is
                                commendable as they ensure that the products are
                                delivered on time. The team is dedicated to
                                providing a timely and hassle-free delivery
                                experience for their customers.
                              </span>
                            </li>
                            <li className="list-group-item d-flex border-0 row g-0 px-0">
                              <span className="col-4 fw-bolder">Returns</span>
                              <span className="col-7 offset-1">
                                <span className="col-7 offset-1">
                                  Although the product is not returnable on this
                                  website, the team is committed to handling any
                                  issues that may arise with the product. If you
                                  experience any problems, the team will be
                                  available to help resolve the issue. We
                                  recommend carefully reviewing the product
                                  details and specifications before making a
                                  purchase to ensure that it is the right fit
                                  for your needs.
                                </span>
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
    </>
  );
};

function mapStateToProps(state) {
  return {
    path_keyword: state.categoryReducer.path_keyword,
    product_list: state.categoryReducer.product_list,
    category_filter_path: state.categoryReducer.category_filter_path,
    product_detail_id: state.product_detailReducer.product_detail_id,
    product_detail: state.product_detailReducer.product_detail,
    product_detail_success: state.product_detailReducer.product_detail_success,
    related_products: state.product_detailReducer.related_products,
  };
}

export default withLastLocation(connect(mapStateToProps)(ProductDetail));
