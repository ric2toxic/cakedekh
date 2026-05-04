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
import {
  BrowserView,
  // MobileView,
  isBrowser,
  // isMobile,
} from "react-device-detect";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
import ListPageB from "./ListPageB";
import ListPage from "./ListPage";
import ListPageBLoading from "./ListPageBLoading";
import ListPageLoading from "./ListPageLoading";
import "./OtherCategory.css";
// eslint-disable-next-line no-unused-vars

const OtherCategory = (props) => {
  const { data, loading, urlData } = props;
  const [loadingDiv, setLoadingDiv] = useState(false);

  useEffect(() => {
    setLoadingDiv(loading);
  }, [loading]);
  return (
    <>
      {/* for bigScreen */}
      {BrowserView && isBrowser ? (
        <>
          {loadingDiv ? (
            <ListPageB data={data} urlData={urlData} />
          ) : (
            <ListPageBLoading />
          )}
        </>
      ) : (
        <div>
          {/* for smallScreen */}
          {loadingDiv ? (
            <ListPage data={data} urlData={urlData} />
          ) : (
            <ListPageLoading />
          )}
        </div>
      )}
    </>
  );
};

export default OtherCategory;
