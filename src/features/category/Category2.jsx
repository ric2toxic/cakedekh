/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-expressions */
/* eslint-disable linebreak-style */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { BrowserView, MobileView, isBrowser, isMobile } from 'react-device-detect';
// eslint-disable-next-line no-unused-vars
import $ from 'jquery';
import Header from '../header/Header';
import CategoryTopBanner from './CategoryTopBanner';
import ProductList from './ProductListLoader';



const Category2 = () => {
 


  return (
    <div>
     <Header />
     <section className="mt-0 ">

      {
        isBrowser?<CategoryTopBanner />:''
      }
        <div className="container-fluid" data-aos="fade-in">
          <div class="d-flex justify-content-between items-center pt-5 pb-4 flex-column flex-lg-row">
            <div>
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item"><a href="#">Home</a></li>
                      <li className="breadcrumb-item"><a href="#">Sneakers</a></li>
                      <li className="breadcrumb-item active" aria-current="page">New Releases</li>
                    </ol>
                </nav>        
                <h1 className="fw-bold fs-3 mb-2">New Releases (121)</h1>
                <p className="m-0 text-muted small">Showing 1 - 9 of 121</p>
            </div>
            <div className="d-flex justify-content-end align-items-center mt-4 mt-lg-0 flex-column flex-md-row">
                <button className="btn bg-light p-3 me-md-3 d-flex align-items-center fs-7 lh-1 w-100 mb-2 mb-md-0 w-md-auto " type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasFilters" aria-controls="offcanvasFilters">
                    <i className="ri-equalizer-line me-2"></i> Filters
                </button>
                    <select className="form-select form-select-sm border-0 bg-light p-3 pe-5 lh-1 fs-7">
                        <option selected>Sort By</option>
                        <option value="1">Hi Low</option>
                        <option value="2">Low Hi</option>
                        <option value="3">Name</option>
                    </select>
            </div>
          </div>
          <ProductList />


        </div>
        
     </section>

    </div >

  );
};

export default Category2;
