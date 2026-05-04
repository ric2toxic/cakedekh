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
import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper";
import ReactImageMagnify from "react-image-magnify";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import ProductImage1 from "../../images/products/product-page-1.jpeg";
import ProductImage2 from "../../images/products/product-page-2.jpeg";
import ProductImage3 from "../../images/products/product-page-3.jpeg";
import ProductImage4 from "../../images/products/product-page-4.jpeg";

import ProductThumbImage1 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage2 from "../../images/products/product-page-thumb-2.jpeg";
import ProductThumbImage3 from "../../images/products/product-page-thumb-1.jpeg";
import ProductThumbImage4 from "../../images/products/product-page-thumb-2.jpeg";

import "./ProductImage.css";

const ProductImage = (props) => {
  const { productImages } = props;
  const [productImage, setProductImage] = useState([]);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [productImgCount, setProductImgCount] = useState("0");
  const [productSlideshowImgCount, setProductSlideshowImgCount] = useState("4");
  // useEffect(() => {
  //   console.log(props.categories);
  // }, [props.categories]);
  // console.log(props.categories);
  // productImgCount<4?setProductSlideshowImgCount(productImgCount);

  useEffect(() => {
    let productImageCount =
      productImages && productImages.length ? productImages.length : 0;
    setProductImage(productImages);
    setProductImgCount(productImageCount);
    if (productImageCount < 4 && productImages.length > 0) {
      setProductSlideshowImgCount(productImageCount);
    }
  }, [productImages]);
  return (
    <div className="row g-3">
      {productImgCount > 0 && (
        <Swiper
          style={{
            "--swiper-navigation-color": "#111827",
            "--swiper-pagination-color": "#111827",
          }}
          loop={true}
          spaceBetween={10}
          navigation={true}
          slidesPerView={1}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          className={
            productImgCount > 1
              ? "mySwiper2 proDetailSwiperSlider"
              : "mySwiper2 proDetailSwiper"
          }
        >
          {(function (rows, i, len) {
            while (++i <= len) {
              let imgKey = i - 1;
              rows.push(
                <SwiperSlide
                  key={imgKey}
                  className="ProDetImageCenter text-center"
                >
                  <ReactImageMagnify
                    {...{
                      smallImage: {
                        alt: "Wristwatch by Ted Baker London",
                        isFluidWidth: true,
                        src: `${productImage[imgKey].popup}`,
                        isHintEnabled: false,
                        sizes:
                          "(max-width: 480px) 100vw, (max-width: 1200px) 30vw, 360px",
                      },
                      largeImage: {
                        alt: "",
                        src: `${productImage[imgKey].original}`,
                        width: 1200,
                        height: 1200,
                      },
                      enlargedImageContainerDimensions: {
                        width: "100%",
                        height: "100%",
                      },
                      className: "zoomImgContainer",
                      imageClassName: "imgContainer",
                      enlargedImagePortalId: "imageMagnifyDiv",
                      isHintEnabled: true,
                      shouldUsePositiveSpaceLens: true,
                    }}
                  />
                </SwiperSlide>
              );
            }
            return rows;
          })([], 0, productImgCount)}
        </Swiper>
      )}
      <div className="text-center">
        {productImgCount > 1 && (
          <Swiper
            onSwiper={setThumbsSwiper}
            loop={true}
            spaceBetween={15}
            slidesPerView={productSlideshowImgCount}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className={
              productImgCount >= 4
                ? "mySwiper proDetailSwiperSwipe mb-3 img4"
                : `mySwiper proDetailSwiperSwipe mb-3 img${productImgCount}`
            }
          >
            {(function (rows, i, len) {
              while (++i <= len) {
                let thumbKey = i - 1;
                rows.push(
                  <SwiperSlide key={thumbKey}>
                    <img src={productImage[thumbKey].thumb} />
                  </SwiperSlide>
                );
              }
              return rows;
            })([], 0, productImgCount)}
          </Swiper>
        )}
      </div>
      {productImage && productImages.length ? (
        <div className="col-12 col-md-12 col-lg-12  ">
          <div id="imageMagnifyDiv" className="w-50 h-50 divImgMagnified"></div>
        </div>
      ) : null}
    </div>
  );
};

export default ProductImage;
