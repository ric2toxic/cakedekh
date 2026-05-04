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
import "./ProductListLoader.css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// /./assets/images/products/product-4.jpg

// eslint-disable-next-line no-unused-vars
import product1 from "../../images/products/product-1.jpg";

const ProductListLoader = (props) => {
  const { showBox } = props;
  return (
    <>
      {(function (rows, i, len) {
        while (++i <= len) {
          rows.push(
            <div
              key={i}
              className="col-6 col-sm-6 col-lg-2 productListContainer"
            >
              <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
                <div className="card-img position-relative h-100">
                  <div className="card-badges w-100">
                    <span className="card-loader w-25 cardLoaderTopMsg">
                      &nbsp;
                    </span>
                  </div>
                  <div className="position-relative overflow-hidden d-block bg-light h-100">
                    <div className="h-100"></div>
                  </div>
                  <div className="position-absolute start-0 bottom-0 end-0 z-index-20 p-2">
                    <div className="productQuickAddLoader">
                      <span className="card-loader w-100 productQuickAddCardLoader"></span>
                    </div>
                  </div>
                </div>
                <div className="card-body px-0">
                  <div className="productTileLoader w-80"></div>
                  <div className="productTileLoader productTileLoaderSmall w-50"></div>
                  <div className="productTileLoader productTileLoaderSmall w-25"></div>
                </div>
              </div>
            </div>
          );
        }
        return rows;
      })([], 0, showBox)}
    </>
  );
};

export default ProductListLoader;
