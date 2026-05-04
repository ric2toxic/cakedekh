import React from "react";
// eslint-disable-next-line no-unused-vars
import "./ProductListLoader.css";
// eslint-disable-next-line no-unused-vars
const ProductListPaginationLoader = () => {
  return (
    <>
      <div className="d-flex flex-column f-w-44 mx-auto my-5 text-center">
        <small className="text-muted">&nbsp;</small>
        <div className="progress f-h-1 mt-3">
          <div
            className="progress-bar bg-dark proList-progress-bar-bg-dark-width"
            role="progressbar"
            aria-valuenow="25"
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
        <div className="btn btn-outline-dark btn-sm mt-5 align-self-center py-3 px-4 border-2">
          ...
        </div>
      </div>
    </>
  );
};

export default ProductListPaginationLoader;
