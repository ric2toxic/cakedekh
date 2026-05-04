/* eslint-disable no-script-url */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable eqeqeq */
/* eslint-disable import/no-unresolved */
/* eslint-disable import/no-named-as-default-member */
/* eslint-disable import/no-named-as-default */
/* eslint-disable max-len */
/* eslint-disable radix */
/* eslint-disable no-console */
/* eslint-disable no-use-before-define */
/* eslint-disable no-shadow */
/* eslint-disable camelcase */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable require-jsdoc */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { Link, useLocation, withRouter } from "react-router-dom";
// import { matchPath } from "react-router";
// import { useSelector, useDispatch } from 'react-redux';
// import $ from "jquery";

import "./Footer.css";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faHome,
//   faUser,
//   faShoppingCart,
//   faShop,
// } from "@fortawesome/free-solid-svg-icons";
// import {
//   faHome,
//   faUser,
//   // faShoppingCart,
//   // faShop,
// } from "@fortawesome/fontawesome-free-regular";

import { BASE_PATH } from "../../app/constants";

const Footer = ({ history }) => {
  // const headerData = useSelector(selectHeaderData);
  // const dispatch = useDispatch();

  // const location = useLocation();
  // const params = queryString.parse(location.search);

  // $(".search-trigger").on("click", function () {
  //   console.log("sss");
  //   $(".srchbx").removeClass("d-none");
  //   $("body").addClass("search-active");
  // });

  return (
    <>
      <footer className="my-0">
        <div className="border-top py-5 mt-4 d-none d-lg-block ">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center flex-column flex-lg-row">
              <div>
                <ul className="list-unstyled">
                  <li className="d-inline-block me-1">
                    <a
                      className="text-decoration-none text-dark-hover transition-all"
                      href="#"
                    >
                      <i className="ri-instagram-fill"></i>
                    </a>
                  </li>
                  <li className="d-inline-block me-1">
                    <a
                      className="text-decoration-none text-dark-hover transition-all"
                      href="#"
                    >
                      <i className="ri-facebook-fill"></i>
                    </a>
                  </li>
                  <li className="d-inline-block me-1">
                    <a
                      className="text-decoration-none text-dark-hover transition-all"
                      href="#"
                    >
                      <i className="ri-twitter-fill"></i>
                    </a>
                  </li>
                  <li className="d-inline-block me-1">
                    <a
                      className="text-decoration-none text-dark-hover transition-all"
                      href="#"
                    >
                      <i className="ri-snapchat-fill"></i>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="d-flex align-items-center justify-content-end flex-column flex-lg-row">
                <p className="small m-0 text-center text-lg-start">
                  &copy; 2022 <a href="#">Aaa</a>
                </p>
                <ul className="list-unstyled mb-0 ms-lg-4 mt-3 mt-lg-0 d-flex justify-content-end align-items-center">
                  <li className="bg-light p-2 d-flex align-items-center justify-content-center me-2">
                    <i className="pi pi-sm pi-paypal"></i>
                  </li>
                  <li className="bg-light p-2 d-flex align-items-center justify-content-center me-2">
                    <i className="pi pi-sm pi-mastercard"></i>
                  </li>
                  <li className="bg-light p-2 d-flex align-items-center justify-content-center me-2">
                    <i className="pi pi-sm pi-american-express"></i>
                  </li>
                  <li className="bg-light p-2 d-flex align-items-center justify-content-center">
                    <i className="pi pi-sm pi-visa"></i>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* mobile stick footer */}
        <nav className="d-lg-none navbar navbar-expand-lg navbar-light bg-white flex-column border-0 p-0">
          <div className="container-fluid  border-top">
            <div className="w-100">
              <div className=" d-flex justify-content-between align-items-center flex-wrap">
                {/* < />!-- Navbar Icons--> */}
                <ul className="list-unstyled mb-0 d-flex align-items-center order-1 order-lg-2 nav-sidelinks">
                  {/* < />!-- Mobile Nav Toggler--> */}
                  {/* < />!-- Navbar Login--> */}
                  <li className="ms-1">
                    <Link
                      className="nav-link text-body fontSizeFoot"
                      to={`${BASE_PATH}`}
                    >
                      {/* <FontAwesomeIcon icon={faHome} /> */}
                      <i class="ri-home-2-line"></i>
                    </Link>
                  </li>
                  <li className="ms-1">
                    <Link
                      className="nav-link text-body fontSizeFoot"
                      to={`${BASE_PATH}login`}
                    >
                      {/* <FontAwesomeIcon icon={faShop} /> */}
                      {/* <i class="ri-store-3-line"></i> */}
                      <i class="ri-heart-line"></i>
                    </Link>
                  </li>
                  <li className="ms-1">
                    <Link
                      className="nav-link text-body fontSizeFoot"
                      to={`${BASE_PATH}login`}
                    >
                      {/* <FontAwesomeIcon icon={faShoppingCart} /> */}
                      <i class="ri-shopping-cart-2-line"></i>
                    </Link>
                  </li>
                  <li className="ms-1">
                    <Link
                      className="nav-link text-body fontSizeFoot"
                      to={`${BASE_PATH}login`}
                    >
                      {/* <FontAwesomeIcon icon={faUser} /> */}
                      <i class="ri-user-3-line"></i>
                      {/* <i class="ri-user-3-fill"></i> */}
                    </Link>
                  </li>
                  {/* < />!-- /Navbar Login--> */}
                </ul>
                {/* < />!-- Navbar Icons--> */}
              </div>
            </div>
          </div>
        </nav>
      </footer>
    </>
  );
};

export default Footer;
