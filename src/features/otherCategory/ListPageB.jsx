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
import { BASE_PATH } from "../../app/constants";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import "swiper/css";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// import ProductList from "./ProductList";
import "./ListPageB.css";
// eslint-disable-next-line no-unused-vars
import { Navigation, Autoplay } from "swiper";

const ListPageB = (props) => {
  const { data, urlData } = props;
  const [productLists, setProductLists] = useState([]);

  useEffect(() => {
    if (data && data.products && data.products.length > 0) {
      setProductLists(data.products);
    }
  }, [data]);

  return (
    <div className="row othrCad m-h-60">
      <div className="w-15 float-start m-h-60">
        <div className="title-small text-muted text-center lead fw-bold bg-white py-5">
          {data && data.heading_title ? data.heading_title : ""}
        </div>
        <div className="w-100 text-center ">
          <Link
            className="btn btn-dark py-2 my-1"
            to={`${BASE_PATH}${urlData}`}
          >
            View All
          </Link>
        </div>
      </div>
      <div className="w-85 float-end">
        <Swiper
          spaceBetween={30}
          slidesPerView={6}
          navigation={true}
          modules={[Navigation]}
          observer={true}
          observeParents={true}
          className="w-100"
        >
          {productLists.map((val, key) => (
            <SwiperSlide key={key}>
              <div className="card border border-transparent position-relative overflow-hidden h-100 transparent">
                <div className="card-img position-relative pt-3">
                  <picture className="position-relative overflow-hidden d-block bg-light">
                    <img
                      className="w-100 img-fluid position-relative z-index-10 ls-bg-m-h-sm-12"
                      title=""
                      src={val.image}
                      alt=""
                    />
                  </picture>
                </div>
                <div className="card-body px-0">
                  <Link
                    className="text-decoration-none link-cover textListOthrLgDot"
                    to={`${BASE_PATH}${val.href}`}
                  >
                    {val.name}
                  </Link>

                  <p className="mt-2 mb-0 small">
                    <span
                      className="text-muted"
                      dangerouslySetInnerHTML={{ __html: val.price }}
                    />
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ListPageB;
