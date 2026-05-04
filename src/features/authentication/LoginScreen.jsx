/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable react-hooks/exhaustive-deps */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { Link, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { useSelector, useDispatch } from "react-redux";
import queryString from "query-string";

// import Button from 'react-bootstrap/Button';
// import Spinner from 'react-bootstrap/Spinner';
// import NumericInput from '../../components/NumericInput';
// import ShowAlert from '../../components/ShowAlert';
// import loginleftside from '../../images/loginicon/login_left_side.png';
// import Indiaflagexp from '../../images/loginicon/India-flag-exp.png';
import "./LoginScreen.css";
// import { loginUser } from '../../api/authenticationAPI';
// import { BASE_PATH } from '../../app/constants';
// import { GoogleAnalytics } from '../../utils/UtilityFunctions';
// import { getRedirectUrl, removeRedirectUrl } from '../../utils/UtilityFunctions';
// import { selectAppData, setAppData } from '../../app/appDataSlice';

const LoginScreen = ({ history }) => {
  const location = useLocation();
  // eslint-disable-next-line no-unused-vars
  const params = queryString.parse(location.search);

  return (
    <div>
      <section className="mt-0 overflow-hidden  vh-100 d-flex justify-content-center align-items-center p-4">
        <div className="col col-md-8 col-lg-6 col-xxl-5">
          <a
            className="navbar-brand fw-bold fs-3 flex-shrink-0 order-0 align-self-center justify-content-center d-flex mx-0 px-0"
            href="./index.html"
          >
            <div className="d-flex align-items-center">
              <svg
                className="f-w-7"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 77.53 72.26"
              >
                <path
                  d="M10.43,54.2h0L0,36.13,10.43,18.06,20.86,0H41.72L10.43,54.2Zm67.1-7.83L73,54.2,68.49,62,45,48.47,31.29,72.26H20.86l-5.22-9L52.15,0H62.58l5.21,9L54.06,32.82,77.53,46.37Z"
                  fill="currentColor"
                  fillRule="evenodd"
                />
              </svg>
            </div>
          </a>
          <div className="shadow-xl p-4 p-lg-5 bg-white">
            <h1 className="text-center fw-bold mb-5 fs-2">Login</h1>
            <form>
              <div className="form-group">
                <label
                  htmlFor="login-email"
                  className="form-label d-flex justify-content-between align-items-center"
                >
                  Email address
                  <a
                    href="./forgotten-password.html"
                    className="text-muted small"
                  >
                    OR Login With OTP
                  </a>
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="login-email"
                  placeholder="name@email.com"
                />
              </div>
              <div className="form-group">
                <label
                  htmlFor="login-password"
                  className="form-label d-flex justify-content-between align-items-center"
                >
                  Password
                  <a
                    href="./forgotten-password.html"
                    className="text-muted small"
                  >
                    Forgot your password?
                  </a>
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="login-password"
                  placeholder="Enter your password"
                />
              </div>
              <button type="submit" className="btn btn-dark d-block w-100 my-4">
                Login
              </button>
            </form>
            <p className="d-block text-center text-muted">
              New customer?{" "}
              <a className="text-muted" href="./register.html">
                Sign up for an account
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginScreen;
