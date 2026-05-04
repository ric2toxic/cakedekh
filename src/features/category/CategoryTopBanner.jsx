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
import "./CategoryTopBanner.css";
// eslint-disable-next-line no-unused-vars
import $ from 'jquery';



const CategoryTopBanner = () => {
 


  return (
    <div className="py-10 bg-img-cover bg-overlay-dark position-relative overflow-hidden bg-pos-center-center rounded-0 categoryTopBannerBackgroundImg">
            <div className="container-fluid position-relative z-index-20" data-aos="fade-right" data-aos-delay="300">
                <h1 className="fw-bold display-6 mb-4 text-white">Latest Arrivals</h1>
                <div className="col-12 col-md-6">
                    <p className="text-white mb-0 fs-5">
                        When it's time to head out and get your Kicks on, have a look at our latest arrivals. Whether you're into Nike, Adidas, Dunks or New Balance, we really have something for everyone!
                    </p>
                </div>
            </div>
        </div>

  );
};

export default CategoryTopBanner;
