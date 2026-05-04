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
  // eslint-disable-next-line no-unused-vars
  BrowserView,
  // MobileView,
  // eslint-disable-next-line no-unused-vars
  isBrowser,
  // isMobile,
} from "react-device-detect";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
import { BASE_PATH } from "../../app/constants";
import Header from "../header/Header";
import ProductList from "./ProductList";
import ProductListLoader from "./ProductListLoader";
// import ProductNotFound from "./ProductNotFound";
import "./Wishlist.css";
import AOS from "aos";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import NoProduct from "../loading/no_product";
import { wishListProductApi } from "../../api/AccountApi";
import custom from "../../app/custom";
import { WishListProductSuccess } from "../../actions/AccountAction";
import { useDispatch } from "react-redux";

const Wishlist = () => {
  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [errorCome, setErrorCome] = useState(false);

  const dispatch = useDispatch();
  const getWishListProduct = async () => {
    try {
      var customer_id = custom.getCookie("customer_id");
      var customer_access_token = custom.getCookie("customer_access_token");
      const result = await wishListProductApi(
        customer_id,
        customer_access_token
      );
      if (result.statusCode === 200) {
        setLoading(true);
        dispatch(WishListProductSuccess(result.data));
        if (
          result &&
          result.data &&
          result.data.products &&
          result.data.products.length !== 0
        ) {
          setErrorCome(false);
        } else {
          setErrorCome(true);
        }
      } else {
        setErrorCome(true);
      }
    } catch (err) {
      // console.log(err);
      setErrorCome(true);
    }
  };
  useEffect(() => {
    getWishListProduct();
  }, [1]);

  useEffect(() => {
    AOS.init();
  }, [1]);
  return (
    <div>
      <Header />
      <section className="mt-0 sticky-banner">
        <div className="container-fluid" data-aos="fade-in">
          <div className="d-flex justify-content-between items-center pt-5 pb-4 flex-column flex-lg-row">
            <div>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="#">Home</a>
                    <Link to={`${BASE_PATH}`}>Home</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Wishlist
                  </li>
                </ol>
              </nav>
              <h1 className="fw-bold fs-3 mb-2">Wishlist</h1>
            </div>
          </div>
          {loading ? <ProductList /> : <ProductListLoader />}

          {/* <NoProduct mssg="Yor wishlist is empty" /> */}
          {/* <ProductNotFound mssg="Please check the spelling or try searching for something else" /> */}
        </div>
      </section>
    </div>
  );
};

export default Wishlist;
