import React from 'react'
import './no_product.css'
import product1 from "../../images/products/no-product-found.png";
import { Link } from "react-router-dom";
import { BASE_PATH } from "../../app/constants";

const NoProduct = (props) => (
  <div className="row g-4">
    <div className="col-12 col-xl-12">
      <div className="col-sm-12 nopadding privacy_text text-center my-sm-2">

        <div className="no_found_img my-sm-2" >
          <img src={product1} alt="Product not found" />
        </div>

        <div className="brand-section container-fluid">
          <div className="title-small text-muted text-left lead fw-bold bg-white py-2 py-md-2">
            Sorry, no products! <br />Add product and try again.
          </div>
          <Link
            className="btn btn-psuedo text-muted"
            to={`${BASE_PATH}`}
            role="button"
          >
            Add Product
          </Link>
        </div>
      </div>

    </div>
  </div>)

export default NoProduct