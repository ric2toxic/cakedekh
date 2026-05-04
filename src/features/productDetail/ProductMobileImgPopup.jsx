/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable array-callback-return */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-plusplus */
/* eslint-disable max-len */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable no-tabs */
/* eslint-disable camelcase */
/* eslint-disable no-console */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect, useRef } from "react";
import Modal from "react-bootstrap/Modal";
// import Button from "react-bootstrap/Button";
// import Spinner from 'react-bootstrap/Spinner';
import "./ProductMobileImgPopup.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Zoom, FreeMode, Navigation, Thumbs } from "swiper";
import $ from "jquery";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/zoom";

import ProductImage1 from "../../images/products/product-page-1.jpeg";
import ProductImage2 from "../../images/products/product-page-2.jpeg";
import ProductImage3 from "../../images/products/product-page-3.jpeg";
import ProductImage4 from "../../images/products/product-page-4.jpeg";

import ProductThumbImage1 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage2 from "../../images/products/product-page-thumb-2.jpeg";
import ProductThumbImage3 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage4 from "../../images/products/product-page-thumb-2.jpeg";

const ProductMobileImgPopup = ({ history, ...props }) => {
  const { handleClose, show, currentSlideImg, popUpCurrentSlide } = props;

  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [productImgCount, setProductImgCount] = useState("4");
  // eslint-disable-next-line no-unused-vars
  const [productSlideshowImgCount, setProductSlideshowImgCount] = useState("4");

  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");
  // const [success, setSuccess] = useState("");
  // const [files, setFiles] = useState([]);
  $(".swiper-zoom-container").on("click", function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    if ($(this).parent().hasClass("swiper-slide-zoomed")) {
      ref.current.swiper.zoom.out();
    } else {
      ref.current.swiper.zoom.in();
    }
  });

  // const slideTo = (index) => thumbsSwiper.slideTo(index);
  // React.useEffect(() => {
  //   setTimeout(() => {
  //     slideTo(2);
  //   }, 2000);
  // }, []);

  const imgChangeEvents = (index) => {
    // imgChangeEvents;
    $(".swiper-slide").removeClass("swiper-slide-zoomed");
    popUpCurrentSlide(index);
  };

  useEffect(() => {
    ref.current.swiper.slideTo(currentSlideImg);
  }, []);
  const ref = useRef(null);
  return (
    <>
      <Modal
        className="areusuredelmbox productMobileImgPopup"
        show={show}
        onHide={handleClose}
      >
        <Modal.Header className="popupMbImg">
          <div className="mbIngtitle text-center fs-3 fw-bold">
            Product Image
          </div>
          <div
            className="nav-link text-body modelClose end-1 m-0"
            onClick={() => handleClose()}
          >
            <i className="ri-close-line"></i>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="row g-0 mbMainDivPopup">
            <Swiper
              ref={ref}
              style={{
                "--swiper-navigation-color": "#fff",
                "--swiper-pagination-color": "#fff",
              }}
              loop={false}
              zoom={true}
              spaceBetween={10}
              navigation={true}
              thumbs={{ swiper: thumbsSwiper }}
              modules={[Zoom, FreeMode, Navigation, Thumbs]}
              onSlideChange={(e) => imgChangeEvents(e)}
              // slideChangeTransitionEnd={imgClickEventss}
              // on={(slideChangeTransitionEnd : { imgClickEventss() })}
              className={
                productImgCount > 1
                  ? "mySwiper2 proDetailSwiperSliderMbPopUp"
                  : "mySwiper2 proDetailSwiperMbPopup"
              }
            >
              <SwiperSlide>
                <div className="swiper-zoom-container">
                  <img src={ProductImage1} />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="swiper-zoom-container">
                  <img src={ProductImage2} />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="swiper-zoom-container">
                  <img src={ProductImage3} />
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="swiper-zoom-container">
                  <img src={ProductImage4} />
                </div>
              </SwiperSlide>
            </Swiper>
            {productImgCount > 1 ? (
              <div className="text-center vh-0">
                <Swiper
                  onSwiper={setThumbsSwiper}
                  loop={false}
                  spaceBetween={15}
                  // slideTo="3"
                  slidesPerView={productSlideshowImgCount}
                  freeMode={true}
                  watchSlidesProgress={true}
                  style={{
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                  }}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper proDetailSwiperSwipeMb mb-3 mt-3"
                >
                  <SwiperSlide>
                    <img src={ProductThumbImage1} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage2} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage3} />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={ProductThumbImage4} />
                  </SwiperSlide>
                </Swiper>
              </div>
            ) : null}
          </div>
        </Modal.Body>
        <Modal.Footer className="areusuredelmboxF">
          {/* <Button
            variant="secondary"
            className="confirpopupcancelbtn"
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button variant="danger" className="confirpopupdelbtn"></Button> */}
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ProductMobileImgPopup;
