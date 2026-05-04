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
import $ from 'jquery';



const CategoryBreadcrumbs = () => {
 


  return (
    <div className="bg-dark py-6">
            <div className="container-fluid">
                <nav className="m-0" aria-label="breadcrumb">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item breadcrumb-light"><a href="#">Home</a></li>
                      <li className="breadcrumb-item breadcrumb-light"><a href="#">T-Shirts</a></li>
                      <li className="breadcrumb-item  breadcrumb-light active" aria-current="page">Osaka Japan Mens T-Shirt</li>
                    </ol>
                </nav>            </div>
        </div>

  );
};

export default CategoryBreadcrumbs;
