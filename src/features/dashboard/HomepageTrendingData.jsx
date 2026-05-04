/* eslint-disable no-unused-expressions */
/* eslint-disable linebreak-style */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-console */
/* eslint-disable jsx-a11y/alt-text */
// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
// import { trendingData } from "../../actions/HomeAction";
import { HomeTrendingSuccess } from "../../actions/HomeAction";
import OtherCategory from "../otherCategory/OtherCategory";
import { trendingProduct } from "../../api/HomeApi";
import custom from "../../app/custom";
import { useDispatch } from "react-redux";
import {
  BrowserView,
  // MobileView,
  isBrowser,
  // isMobile,
} from "react-device-detect";
const HomepageTrendingData = ({ trendingProductData }) => {
  const [loading, setLoading] = useState(false);
  const [errorCome, setErrorCome] = useState(false);

  const dispatch = useDispatch();
  const getTrendingProduct = async () => {
    try {
      var customer_id = custom.getCookie("customer_id");
      var customer_access_token = custom.getCookie("customer_access_token");
      var custom_store = custom.getCookie("custom_store");
      var preferences = custom.getCookie("preferences");
      var limit = BrowserView && isBrowser ? 9 : 6;
      const result = await trendingProduct(
        customer_id,
        customer_access_token,
        custom_store,
        preferences,
        limit
      );
      if (result.statusCode === 200) {
        setLoading(false);
        dispatch(HomeTrendingSuccess(result.data));
        if (
          result &&
          result.data &&
          result.data.products &&
          result.data.products.length !== 0
        ) {
          setErrorCome(false);
        } else {
          setErrorCome(true);
        }
      } else {
        setLoading(false);
        setErrorCome(true);
      }
    } catch (err) {
      setLoading(false);
      setErrorCome(true);
    }
  };
  useEffect(() => {
    setLoading(true);
    getTrendingProduct();
  }, [1]);

  // useEffect(() => {}, [trendingProductData]);
  // console.log(errorCome);
  return (
    <>
      {!errorCome ? (
        <OtherCategory
          data={trendingProductData}
          loading={loading}
          urlData="cad/trendingProduct"
        />
      ) : null}
    </>
  );
};

const mapStateToProps = (state) => ({
  trendingProductData: state.homeReducer.trending_product,
});

// const mapDispatchToProps = (dispatch) => ({
//   trendingData: () => dispatch(trendingData(6)),
// });

export default connect(mapStateToProps)(HomepageTrendingData);

// https://stackoverflow.com/questions/61884160/why-async-await-doesnt-work-well-in-use-effect-in-react
