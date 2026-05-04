/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-expressions */
/* eslint-disable linebreak-style */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper";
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

import "./ProductImageMobile.css";

import ProductMobileImgPopup from "./ProductMobileImgPopup";

const ProductImageMobile = (props) => {
  const { disableScrlMb, enableScrlMb } = props;
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [productImgCount, setProductImgCount] = useState("4");
  const [productSlideshowImgCount, setProductSlideshowImgCount] = useState("4");
  const [showImgPopUp, setShowImgPopUp] = useState(false);
  const [currentSlideImg, setCurrentSlideImg] = useState(0);
  // useEffect(() => {
  //   console.log(props.categories);
  // }, [props.categories]);
  // console.log(props.categories);
  // productImgCount<4?setProductSlideshowImgCount(productImgCount);
  // $(".proDetailSwiperSliderMb img").on("dblclick", function () {
  //   console.log("hi");
  // });

  // useEffect(() => {
  //   $("proDetailSwiperMb img").dblclick(function () {
  //     alert("The paragraph was double-clicked.");
  //   });
  // }, [1]);
  const imgClickEvent = (e) => {
    setShowImgPopUp(true);
  };

  const imgClickEvents = (e) => {
    setCurrentSlideImg(e.snapIndex);
  };

  const popUpCurrentSlide = (e) => {
    setCurrentSlideImg(e.snapIndex);
    mainRef.current.swiper.slideTo(e.snapIndex);
  };
  const mainRef = useRef(null);
  return (
    <>
      {showImgPopUp && (
        <ProductMobileImgPopup
          show={showImgPopUp}
          handleClose={() => setShowImgPopUp(false)}
          popUpCurrentSlide={popUpCurrentSlide}
          // handleSucessProcees={() => {
          //   window.location.reload();
          // }}
          currentSlideImg={currentSlideImg}
          {...props}
        />
      )}

      <div className="row g-0 mbMainDiv">
        <Swiper
          ref={mainRef}
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          loop={false}
          spaceBetween={10}
          navigation={true}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          // slideChangeTransitionEnd={imgClickEventss}
          // on={(slideChangeTransitionEnd : { imgClickEventss() })}
          onSlideChange={(e) => imgClickEvents(e)}
          className={
            productImgCount > 1
              ? "mySwiper2 proDetailSwiperSliderMb"
              : "mySwiper2 proDetailSwiperMb"
          }
        >
          <SwiperSlide>
            <div
              className="swiperZoomContainer"
              onClick={(e) => imgClickEvent(e)}
            >
              <img src={ProductImage1} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="swiperZoomContainer"
              onClick={(e) => imgClickEvent(e)}
            >
              <img src={ProductImage2} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="swiperZoomContainer"
              onClick={(e) => imgClickEvent(e)}
            >
              <img src={ProductImage3} />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="swiperZoomContainer"
              onClick={(e) => imgClickEvent(e)}
            >
              <img src={ProductImage4} />
            </div>
          </SwiperSlide>
        </Swiper>
        {productImgCount > 1 ? (
          <div className="text-center">
            <Swiper
              onSwiper={setThumbsSwiper}
              loop={false}
              spaceBetween={15}
              slidesPerView={productSlideshowImgCount}
              freeMode={true}
              watchSlidesProgress={true}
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
    </>
  );
};

export default ProductImageMobile;
