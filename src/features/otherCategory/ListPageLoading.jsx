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
import "./ListPageLoading.css";

const ListPageLoading = (props) => {
  const { listVal } = props;

  const [showListVal, setShowListVal] = useState(2);
  useEffect(() => {
    if (listVal && listVal !== "") {
      setShowListVal(listVal);
    }
  }, [listVal]);

  return (
    <>
      <div className="w-100">
        <div className="w-65 float-start">
          <h1 className="fw-bold fs-3 mb-2 textListOthrDot">New Releases</h1>
        </div>
        <div className="w-35 float-end">
          <button className="btn btn-dark py-2 my-1">View All</button>
          {/* <div className="productTileOthrMbLoader productTileOthrMbLoaderTopSmall py-2 my-1"></div> */}
        </div>
      </div>
      <div className="row w-100 g-4">
        {(function (rows, i, len) {
          while (++i <= len) {
            rows.push(
              <div key={i} className="col-6 col-sm-6 col-lg-4">
                <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
                  <div className="card-img position-relative vh-19">
                    <div className="card-loader w-100 cardLoaderTopMsg h-100 bg-othrmbcad">
                      &nbsp;
                    </div>
                  </div>
                  <div className="card-body px-0">
                    <div className="productTileOthrMbLoader w-100"></div>
                    <div className="productTileOthrMbLoader productTileOthrMbLoaderTopSmall mt-2 mb-0 w-70"></div>
                  </div>
                </div>
              </div>
            );
          }
          return rows;
        })([], 0, showListVal)}
      </div>
    </>
  );
};

export default ListPageLoading;
