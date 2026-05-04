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
import {
  BrowserView,
  // MobileView,
  isBrowser,
  // isMobile,
} from "react-device-detect";
// eslint-disable-next-line no-unused-vars
import $ from "jquery";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { useDispatch } from "react-redux";
import custom from "../../app/custom";
import Header from "../header/Header";
import CategoryTopBanner from "./CategoryTopBanner";
import ProductList from "./ProductList";
import "./Category.css";
import {
  product_listData,
  product_pagination_listData,
  CategoryFilterPathSuccess,
  CategoryPathKeywordSuccess,
  getFilterData,
  CategoryFilterSuccess,
  CategoryProductError,
  CategoryProductPaginationSuccess,
  CategoryProductSuccess,
} from "../../actions/CategoryAction";
import { getFilterDataApi, productListApi } from "../../api/CategoryApi";
import AOS from "aos";
import Footer from "../footer/Footer";

const Category = (props) => {
  const { match } = props;
  const [categoryName] = useState(props.match);
  const [path, setPath] = useState("");
  const [pageVal, setPageVal] = useState(1);
  const [search, setSearch] = useState("");
  const [stockFilterVal, setStockFilterVal] = useState(props.stockFilter);
  const [searchFilter, setSearchFilter] = useState([]);
  const [searchOption, setSearchOption] = useState([]);
  const [searchPrice, setSearchPrice] = useState("all");
  const [searchRating, setSearchRating] = useState("all");
  const [searchSort, setSearchSort] = useState("sort_order&order=ASC");
  // const [productCount, setProductCount] = useState(-1);
  // const [showLimit, setShowLimit] = useState(16);
  // const [priceWithCurrency, setPriceWithCurrency] = useState("");
  const [lastFilterAction, setLastFilterAction] = useState("");
  const [customStore] = useState(custom.getCookie("custom_store"));
  const [sortDrawerOpen, setSortDrawerOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [clearanceSale, setClearanceSale] = useState(0);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const getFilterDataFunc = async (
    search_filter,
    filter_data,
    last_filter_action
  ) => {
    try {
      const result = await getFilterDataApi(filter_data);
      dispatch(CategoryFilterSuccess(result.data));
      setLoading(false);
    } catch (err) {
      setLoading(false);
      dispatch(CategoryProductError(err));
    }
  };

  const productListDataFunc = async (search_filter, filter_data) => {
    try {
      const result = await productListApi(filter_data);
      dispatch(CategoryProductSuccess(result.data));
      setLoading(false);
    } catch (err) {
      setLoading(false);
      dispatch(CategoryProductError(err));
    }
  };

  const productPaginationListDataFunc = async (filter_data) => {
    try {
      const result = await productListApi(filter_data);
      dispatch(CategoryProductPaginationSuccess(result.data));
      setLoading(false);
    } catch (err) {
      setLoading(false);
      dispatch(CategoryProductError(err));
    }
  };

  function getProductListWithUrlFilters(type = "product_list") {
    var filter = [];
    var price_filtering = "all";
    var option = [];
    var sorting = "sort_order&order=ASC";
    var get_rating_filter = "all";
    var get_search = "";
    var stock_filter = 0;
    var last_filter_action = "";
    var clearance_sale = 0;

    if (window.location.hash) {
      var hash = window.location.hash;
      dispatch(CategoryFilterPathSuccess(hash));
      var filter_arr_str = getUrlParameter("filter", hash);
      if (filter_arr_str && typeof filter_arr_str != "undefined") {
        var arr_filter_data = filter_arr_str.split(",");
        arr_filter_data = arr_filter_data.filter(Boolean);
        if (arr_filter_data.length > 0) {
          $.each(arr_filter_data, function (index, value) {
            filter.push(parseInt(value, 10));
          });
        }
      }

      var option_str = getUrlParameter("option", hash);
      if (option_str && typeof option_str != "undefined") {
        var arr_option_data = option_str.split(",");
        arr_option_data = arr_option_data.filter(Boolean);
        if (arr_option_data.length > 0) {
          $.each(arr_option_data, function (index, value) {
            option.push(value);
          });
        }
      }

      var price_filter = getUrlParameter("price_filter", hash);
      if (price_filter && typeof price_filter != "undefined") {
        price_filtering = price_filter;
      }

      var search_sort = getUrlParameter("sort", hash);
      if (search_sort && typeof search_sort != "undefined") {
        var sorting_order = getUrlParameter("order", hash);
        if (sorting_order && typeof sorting_order != "undefined") {
          search_sort = search_sort + "&order=" + sorting_order;
        }
        sorting = search_sort;
      }

      var rating_filter = getUrlParameter("rating_filter", hash);
      if (rating_filter && typeof rating_filter != "undefined") {
        get_rating_filter = rating_filter;
      }

      var search = getUrlParameter("search", hash);
      if (search && typeof search != "undefined") {
        get_search = search;
      }

      var get_stock_filter = getUrlParameter("stock_filter", hash);

      if (get_stock_filter && get_stock_filter === "1") {
        stock_filter = get_stock_filter;
      }

      var last_filter = getUrlParameter("last_filter_action", hash);
      if (last_filter && typeof last_filter != "undefined") {
        last_filter_action = last_filter;
      }

      var get_clearance_sale = getUrlParameter("clearance_sale", hash);
      if (get_clearance_sale && typeof get_clearance_sale != "undefined") {
        clearance_sale = get_clearance_sale;
      }
    }

    setSearchFilter(filter);
    setSearchPrice(price_filtering);
    setSearchOption(option);
    setSearchSort(sorting);
    setSearchRating(get_rating_filter);
    setSearch(get_search);
    setStockFilterVal(stock_filter);
    setLastFilterAction(last_filter_action);
    setClearanceSale(clearance_sale);
    if (type === "product_list") {
      getProductData(
        filter,
        option,
        get_rating_filter,
        price_filtering,
        sorting,
        get_search,
        stock_filter,
        last_filter_action,
        clearance_sale
      );
    } else {
      getFilterData(
        filter,
        option,
        get_rating_filter,
        price_filtering,
        sorting,
        get_search,
        stock_filter,
        last_filter_action,
        clearance_sale
      );
    }
  }

  function getFilterData(
    search_filter,
    search_option,
    search_rating,
    search_price,
    search_sort,
    search,
    stock_filter,
    last_filter_action
  ) {
    $("body").removeClass("loaded").addClass("loading");
    var search_filter_join = search_filter.join();
    search_option = search_option.join();
    setPageVal(1);
    var filter_data =
      "path=" +
      match.params.path +
      "&page=" +
      1 +
      "&filter=" +
      search_filter_join +
      "&option=" +
      search_option +
      "&rating_filter=" +
      search_rating +
      "&price_filter=" +
      search_price +
      "&sort=" +
      search_sort +
      "&search=" +
      search +
      "&stock_filter=" +
      stock_filter +
      "&last_filter_action=" +
      last_filter_action +
      "&custom_store=" +
      customStore;
    // props.dispatch(
    //   getFilterData(search_filter, filter_data, last_filter_action)
    // );
    setLoading(true);
    getFilterDataFunc(search_filter, filter_data, last_filter_action);
  }

  function getProductData(
    search_filter,
    search_option,
    search_rating,
    search_price,
    search_sort,
    search,
    stock_filter,
    last_filter_action,
    clearance_sale
  ) {
    $("html, body").animate({ scrollTop: 0 }, 800);
    $("body").removeClass("loaded").addClass("loading");
    var search_filter_join = search_filter.join();
    search_option = search_option.join();
    var customer_id = custom.getCookie("customer_id");
    var customer_access_token = custom.getCookie("customer_access_token");
    var cart_session_id = custom.getCookie("cart_session_id");
    var wishlist_session_id = custom.getCookie("wishlist_session_id");
    setPageVal(1);

    var filter_data = "";
    if (match.params.path2 && match.params.path2 !== "") {
      filter_data =
        "path=" +
        match.params.path +
        "/" +
        match.params.path2 +
        "&page=" +
        1 +
        "&filter_retain=1&filter=" +
        search_filter_join +
        "&option=" +
        search_option +
        "&rating_filter=" +
        search_rating +
        "&price_filter=" +
        search_price +
        "&sort=" +
        search_sort +
        "&search=" +
        search +
        "&stock_filter=" +
        stock_filter +
        "&last_filter_action=" +
        last_filter_action +
        "&custom_store=" +
        customStore +
        "&customer_id=" +
        customer_id +
        "&customer_access_token=" +
        customer_access_token +
        "&wishlist_session_id=" +
        wishlist_session_id +
        "&cart_session_id=" +
        cart_session_id +
        "&clearance_sale=" +
        clearance_sale;
      setPath(match.params.path + "/" + match.params.path2);
    } else {
      filter_data =
        "path=" +
        match.params.path +
        "&page=" +
        1 +
        "&filter_retain=1&filter=" +
        search_filter_join +
        "&option=" +
        search_option +
        "&rating_filter=" +
        search_rating +
        "&price_filter=" +
        search_price +
        "&sort=" +
        search_sort +
        "&search=" +
        search +
        "&stock_filter=" +
        stock_filter +
        "&last_filter_action=" +
        last_filter_action +
        "&custom_store=" +
        customStore +
        "&customer_id=" +
        customer_id +
        "&customer_access_token=" +
        customer_access_token +
        "&wishlist_session_id=" +
        wishlist_session_id +
        "&cart_session_id=" +
        cart_session_id +
        "&clearance_sale=" +
        clearance_sale;
      setPath(match.params.path);
    }

    if (props.handpickedIds) {
      filter_data = filter_data + "&handpicked_ids=" + props.handpickedIds;
    }
    if (props.randomString) {
      filter_data = filter_data + "&random_string=" + props.randomString;
    }
    if (props.productTotal) {
      filter_data = filter_data + "&product_total=" + props.productTotal;
    }
    // product_listData(search_filter, filter_data);
    // props.dispatch(product_listData(search_filter, filter_data));
    setLoading(true);
    productListDataFunc(search_filter, filter_data);
  }

  function paginationData() {
    $(".btn_browse_more").removeClass("page_auto_load");
    let page = pageVal;
    page = page + 1;
    var search_filter = searchFilter.join();
    var search_option = searchOption.join();
    var clearance_sale = clearanceSale;
    var customer_id = custom.getCookie("customer_id");
    var customer_access_token = custom.getCookie("customer_access_token");
    var cart_session_id = custom.getCookie("cart_session_id");
    var wishlist_session_id = custom.getCookie("wishlist_session_id");
    setPageVal(page);
    var filter_data = "";

    let path = match.params.path;
    if (match.params.path2 && match.params.path2 !== "") {
      path = path + "/" + match.params.path2;
    }

    filter_data =
      "path=" +
      path +
      "&page=" +
      page +
      "&filter_retain=1&filter=" +
      search_filter +
      "&option=" +
      search_option +
      "&rating_filter=" +
      searchRating +
      "&price_filter=" +
      searchPrice +
      "&sort=" +
      searchSort +
      "&search=" +
      search +
      "&stock_filter=" +
      stockFilterVal +
      "&last_filter_action=" +
      lastFilterAction +
      "&custom_store=" +
      customStore +
      "&customer_id=" +
      customer_id +
      "&customer_access_token=" +
      customer_access_token +
      "&wishlist_session_id=" +
      wishlist_session_id +
      "&cart_session_id=" +
      cart_session_id +
      "&clearance_sale=" +
      clearance_sale;

    if (props.handpickedIds) {
      filter_data = filter_data + "&handpicked_ids=" + props.handpickedIds;
    }

    if (props.randomString) {
      filter_data = filter_data + "&random_string=" + props.randomString;
    }

    if (props.productTotal) {
      filter_data = filter_data + "&product_total=" + props.productTotal;
    }
    // props.dispatch(product_pagination_listData(filter_data));
    setLoading(true);
    productPaginationListDataFunc(filter_data);
  }

  function applyFilter() {
    $(".filter_checkbox").removeClass("checkbox_visual_check");
    $(".filter_checkbox").removeClass("checkbox_visual_uncheck");
    addFilterInHistoryState(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      search,
      stockFilterVal,
      lastFilterAction
    );
    getProductData(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      search,
      stockFilterVal,
      lastFilterAction
    );

    setFilterDrawerOpen(false);
    $(".filter_drawer_div").parent().removeClass("drawerShow");
    $(".filter_drawer_div").parent().addClass("drawerCollapse");
  }

  function callAjaxToFilter(newValue) {
    var filter_id;
    var checked = false;
    if ($("#filter" + newValue.props.filter.filter_id).is(":checked")) {
      filter_id = newValue.props.filter.filter_id;
      checked = true;
    } else {
      filter_id = newValue.props.filter.filter_id;
      checked = false;
    }

    var filter = searchFilter;
    if (checked) {
      filter.push(filter_id);
    } else {
      filter = $.grep(filter, function (a) {
        return a !== filter_id;
      });
    }

    setSearchFilter(filter);
    setLastFilterAction("filter");
    getFilterData(
      filter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      search,
      stockFilterVal,
      "filter"
    );
  }

  function callAjaxToRemoveAllFilter() {
    setSearchFilter([]);
    setSearchOption([]);
    setSearchPrice("all");
    setSearchRating("");
    setLastFilterAction("filter");
    getFilterData(
      [],
      [],
      "",
      "all",
      searchSort,
      search,
      stockFilterVal,
      "filter"
    );
  }

  function callAjaxToRating(newValue) {
    setSearchFilter(newValue);
    setLastFilterAction("rating");
    getFilterData(
      searchFilter,
      searchOption,
      newValue,
      searchPrice,
      searchSort,
      search,
      stockFilterVal,
      "rating"
    );
  }

  function callAjaxToPrice(newValue) {
    var search_price = newValue.min + "-" + newValue.max;
    setSearchPrice(search_price);
    setLastFilterAction("price");
    getFilterData(
      searchFilter,
      searchOption,
      searchRating,
      search_price,
      searchSort,
      search,
      stockFilterVal,
      "price"
    );
  }

  function callAjaxToRemovePrice() {
    setSearchPrice("all");
    setLastFilterAction("price");
    getFilterData(
      searchFilter,
      searchOption,
      searchRating,
      "all",
      searchSort,
      search,
      stockFilterVal,
      "price"
    );
  }

  function callAjaxToSort(newValue) {
    var search_sort = newValue.props.sort.query_string;
    setSearchSort(search_sort);
    addFilterInHistoryState(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      search_sort,
      search,
      stockFilterVal,
      lastFilterAction
    );
    getProductData(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      search_sort,
      search,
      stockFilterVal,
      lastFilterAction
    );
    setSortDrawerOpen(false);
    $(".sort_drawer_div").parent().removeClass("drawerShow");
    $(".sort_drawer_div").parent().addClass("drawerCollapse");
  }

  function callAjaxToStock(newValue) {
    setStockFilterVal(newValue);
    setLastFilterAction("stock");
  }

  function search_out_of_stock() {
    setStockFilterVal(1);
    setLastFilterAction("stock");

    addFilterInHistoryState(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      search,
      1,
      "stock"
    );
    getProductData(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      search,
      1,
      "stock"
    );
  }

  function retry() {
    addFilterInHistoryState(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      search,
      stockFilterVal,
      lastFilterAction
    );
    getProductData(
      searchFilter,
      searchOption,
      searchRating,
      searchPrice,
      searchSort,
      stockFilterVal,
      lastFilterAction
    );
  }

  function addFilterInHistoryState(
    filter,
    option,
    rating_filter,
    price_filter,
    sorting,
    search,
    stock_filter,
    last_filter_action
  ) {
    var final_url = window.location;
    var filter_string = "";

    if (window.location.hash) {
      var url = window.location.href;
      var url_page = url.split("&");
      final_url = url_page[0].split("#!");

      if (final_url.length === 1) {
        var url_page2 = url_page[1].split("#!");
        final_url = final_url + "&" + url_page2[0];
      } else {
        final_url = final_url[0];
      }

      filter_string =
        "#!filter=" +
        filter.join() +
        "&price_filter=" +
        price_filter +
        "&option=" +
        option.join() +
        "&sort=" +
        sorting +
        "&rating_filter=" +
        rating_filter +
        "&search=" +
        search +
        "&stock_filter=" +
        stock_filter +
        "&last_filter_action=" +
        last_filter_action;
    } else {
      filter_string =
        "#!filter=" +
        filter.join() +
        "&price_filter=" +
        price_filter +
        "&option=" +
        option.join() +
        "&sort=" +
        sorting +
        "&rating_filter=" +
        rating_filter +
        "&search=" +
        search +
        "&stock_filter=" +
        stock_filter +
        "&last_filter_action=" +
        last_filter_action;
    }

    window.history.pushState("", null, final_url + filter_string);
    dispatch(CategoryFilterPathSuccess(filter_string));
  }

  function getUrlParameter(sParam, url) {
    var sPageURL = decodeURIComponent(url.substring(1)),
      sURLVariables = sPageURL.split("&"),
      sParameterName,
      i;

    for (i = 0; i < sURLVariables.length; i++) {
      sParameterName = sURLVariables[i].split("=");

      if (sParameterName[0] === sParam) {
        return sParameterName[1] === undefined ? true : sParameterName[1];
      }
    }
  }

  function toggleSortDrawer() {
    setSortDrawerOpen(!sortDrawerOpen);
    if (!sortDrawerOpen) {
      $(".sort_drawer_div").parent().addClass("drawerShow");
      $(".sort_drawer_div").parent().removeClass("drawerCollapse");
    } else {
      $(".sort_drawer_div").parent().removeClass("drawerShow");
      $(".sort_drawer_div").parent().addClass("drawerCollapse");
    }
  }

  function toggleFilterDrawer() {
    setFilterDrawerOpen(!filterDrawerOpen);
    if (!filterDrawerOpen) {
      $(".filter_drawer_div").parent().addClass("drawerShow");
      $(".filter_drawer_div").parent().removeClass("drawerCollapse");
      getProductListWithUrlFilters("filter");
    } else {
      $(".filter_drawer_div").parent().removeClass("drawerShow");
      $(".filter_drawer_div").parent().addClass("drawerCollapse");
    }
  }

  useEffect(() => {
    AOS.init();

    //   $(document).delegate('.nav-tabs a', 'click', function(e) {
    //     var tab_id = $(this).attr('data-target');
    //     $(".filters_tab_btn li").removeClass("active");
    //     $(this).parent("li").addClass("active");
    //     $(".filter_group").removeClass('in active');
    //     $(tab_id).addClass('in active');
    //  });

    //  $(document).delegate('.sort_filter_bottom_btn', 'click', function(e) {
    //    self.props.sorts.map((value, index) => {
    //        if(value.selected === 'active')
    //        {
    //          $('#sort_'+index).prop('checked', true);
    //          return true;
    //        }
    //        else
    //        {
    //          return true;
    //        }
    //    });
    //  });

    if (!props.pathKeyword && props.pathKeyword !== match.params.path) {
      getProductListWithUrlFilters();
    }

    // $(window).scroll(function () {
    //   if ($(".btn_browse_more").hasClass("page_auto_load")) {
    //     let pos_browse_more = $(".page_auto_load").offset().top;
    //     let scrollTop = $(window).scrollTop();
    //     let pos_area = pos_browse_more - 5000;
    //     if (scrollTop > pos_area) {
    //       $(".page_auto_load").click();
    //     }
    //   }
    // });
  }, [1]);

  // useEffect(() => {
  //   console.log(props.categories);
  // }, [props.categories]);
  // console.log(props.categories);
  return (
    <div>
      <Header />
      <section className="mt-0 sticky-banner scrollHide">
        {isBrowser && BrowserView ? <CategoryTopBanner /> : ""}
        <div className="container-fluid" data-aos="fade-in">
          <div className="d-flex justify-content-between items-center pt-4 pb-4 flex-column flex-lg-row">
            <div>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <a href="#">Home</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="#">Sneakers</a>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    {props.categoriesNameObj &&
                    props.categoriesNameObj.category_info &&
                    props.categoriesNameObj.category_info.name &&
                    props.categoriesNameObj.category_info.name !== ""
                      ? props.categoriesNameObj.category_info.name
                      : ""}
                  </li>
                </ol>
              </nav>
              <h1 className="fw-bold fs-3 mb-2">
                {props.categoriesNameObj &&
                props.categoriesNameObj.category_info &&
                props.categoriesNameObj.category_info.name &&
                props.categoriesNameObj.category_info.name !== ""
                  ? props.categoriesNameObj.category_info.name
                  : "Name Loading..."}{" "}
                {props.productTotal ? `(${props.productTotal})` : ""}
              </h1>
              <p className="m-0 text-muted small">
                {props.productTotal
                  ? `Showing 1 - ${props.productList.length} of ${props.productTotal}`
                  : "Showing...."}
              </p>
            </div>
            <div className="d-flex justify-content-end align-items-center mt-4 mt-lg-0 flex-column flex-md-row">
              <button
                className="btn bg-light p-3 me-md-3 d-flex align-items-center fs-7 lh-1 w-100 mb-2 mb-md-0 w-md-auto "
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasFilters"
                aria-controls="offcanvasFilters"
              >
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
          <ProductList
            loading={loading}
            products={props.productList}
            productTotal={props.productTotal}
            paginationData={paginationData}
          />
        </div>
      </section>
      {/* <!-- Filters Offcanvas--> */}
      <div
        className="offcanvas offcanvas-end"
        tabindex="-1"
        id="offcanvasFilters"
        aria-labelledby="offcanvasFiltersLabel"
      >
        <div className="offcanvas-header pb-0 d-flex align-items-center">
          <h5 className="offcanvas-title" id="offcanvasFiltersLabel">
            Category Filters
          </h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <div className="d-flex flex-column justify-content-between w-100 h-100">
            {/* <!-- Filters--> */}
            <div>
              {/* <!-- Price Filter --> */}
              <div className="py-4 widget-filter widget-filter-price border-top">
                <a
                  className="small text-body text-decoration-none text-secondary-hover transition-all transition-all fs-6 fw-bolder d-block collapse-icon-chevron"
                  data-bs-toggle="collapse"
                  href="#filter-modal-price"
                  role="button"
                  aria-expanded="true"
                  aria-controls="filter-modal-price"
                >
                  Price
                </a>
                <div id="filter-modal-price" className="collapse show">
                  <div className="filter-price mt-6"></div>
                  <div className="d-flex justify-content-between align-items-center mt-7">
                    <div className="input-group mb-0 me-2 border">
                      <span className="input-group-text bg-transparent fs-7 p-2 text-muted border-0">
                        $
                      </span>
                      <input
                        type="number"
                        min="00"
                        max="1000"
                        step="1"
                        className="filter-min form-control-sm border flex-grow-1 text-muted border-0"
                      />
                    </div>
                    <div className="input-group mb-0 ms-2 border">
                      <span className="input-group-text bg-transparent fs-7 p-2 text-muted border-0">
                        $
                      </span>
                      <input
                        type="number"
                        min="00"
                        max="1000"
                        step="1"
                        className="filter-max form-control-sm flex-grow-1 text-muted border-0"
                      />
                    </div>
                  </div>{" "}
                </div>
              </div>
              {/* <!-- / Price Filter -->
    
            <!-- Brands Filter --> */}
              <div className="py-4 widget-filter border-top">
                <a
                  className="small text-body text-decoration-none text-secondary-hover transition-all transition-all fs-6 fw-bolder d-block collapse-icon-chevron"
                  data-bs-toggle="collapse"
                  href="#filter-modal-brands"
                  role="button"
                  aria-expanded="true"
                  aria-controls="filter-modal-brands"
                >
                  Brands
                </a>
                <div id="filter-modal-brands" className="collapse show">
                  <div className="input-group my-3 py-1">
                    <input
                      type="text"
                      className="form-control py-2 filter-search rounded"
                      placeholder="Search"
                      aria-label="Search"
                    />
                    <span className="input-group-text bg-transparent p-2 position-absolute top-10 end-0 border-0 z-index-20">
                      <i className="ri-search-2-line text-muted"></i>
                    </span>
                  </div>
                  <div className="simplebar-wrapper cadOFScrl">
                    <div className="filter-options" data-pixr-simplebar>
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-0"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-0"
                        >
                          Adidas{" "}
                          <span className="text-muted ms-1 fs-9">(21)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-1"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-1"
                        >
                          Asics{" "}
                          <span className="text-muted ms-1 fs-9">(13)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-2"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-2"
                        >
                          Canterbury{" "}
                          <span className="text-muted ms-1 fs-9">(18)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-3"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-3"
                        >
                          Converse{" "}
                          <span className="text-muted ms-1 fs-9">(25)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-4"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-4"
                        >
                          Donnay{" "}
                          <span className="text-muted ms-1 fs-9">(11)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-5"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-5"
                        >
                          Nike{" "}
                          <span className="text-muted ms-1 fs-9">(19)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-6"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-6"
                        >
                          Millet{" "}
                          <span className="text-muted ms-1 fs-9">(24)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-7"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-7"
                        >
                          Puma{" "}
                          <span className="text-muted ms-1 fs-9">(11)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-8"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-8"
                        >
                          Reebok{" "}
                          <span className="text-muted ms-1 fs-9">(19)</span>
                        </label>
                      </div>{" "}
                      <div className="form-group form-check-custom mb-1">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="filter-brands-modal-9"
                        />
                        <label
                          className="form-check-label fw-normal text-body flex-grow-1 d-flex align-items-center"
                          for="filter-brands-modal-9"
                        >
                          Under Armour{" "}
                          <span className="text-muted ms-1 fs-9">(24)</span>
                        </label>
                      </div>{" "}
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- / Brands Filter -->
    
            <!-- Sizes Filter --> */}
              <div className="py-4 widget-filter border-top">
                <a
                  className="small text-body text-decoration-none text-secondary-hover transition-all transition-all fs-6 fw-bolder d-block collapse-icon-chevron"
                  data-bs-toggle="collapse"
                  href="#filter-modal-sizes"
                  role="button"
                  aria-expanded="true"
                  aria-controls="filter-modal-sizes"
                >
                  Sizes
                </a>
                <div id="filter-modal-sizes" className="collapse show">
                  <div className="filter-options mt-3">
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-0"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-0"
                      >
                        6.5
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-1"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-1"
                      >
                        7
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-2"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-2"
                      >
                        7.5
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-3"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-3"
                      >
                        8
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-4"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-4"
                      >
                        8.5
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-5"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-5"
                      >
                        9
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-6"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-6"
                      >
                        9.5
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-7"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-7"
                      >
                        10
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-8"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-8"
                      >
                        10.5
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-9"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-9"
                      >
                        11
                      </label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-2 mb-2 form-check-bg form-check-custom">
                      <input
                        type="checkbox"
                        className="form-check-bg-input"
                        id="filter-sizes-modal-10"
                      />
                      <label
                        className="form-check-label fw-normal"
                        for="filter-sizes-modal-10"
                      >
                        11.5
                      </label>
                    </div>{" "}
                  </div>
                </div>
              </div>
              {/* <!-- / Sizes Filter --> */}

              {/* <!-- Colour Filter --> */}
              <div className="py-4 widget-filter border-top">
                <a
                  className="small text-body text-decoration-none text-secondary-hover transition-all transition-all fs-6 fw-bolder d-block collapse-icon-chevron"
                  data-bs-toggle="collapse"
                  href="#filter-modal-colour"
                  role="button"
                  aria-expanded="true"
                  aria-controls="filter-modal-colour"
                >
                  Colour
                </a>
                <div id="filter-modal-colour" className="collapse show">
                  <div className="filter-options mt-3">
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-primary">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-0"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-0"
                      ></label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-success">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-1"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-1"
                      ></label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-danger">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-2"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-2"
                      ></label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-info">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-3"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-3"
                      ></label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-warning">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-4"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-4"
                      ></label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-dark">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-5"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-5"
                      ></label>
                    </div>{" "}
                    <div className="form-group d-inline-block mr-1 mb-1 form-check-solid-bg-checkmark form-check-custom form-check-secondary">
                      <input
                        type="checkbox"
                        className="form-check-color-input"
                        id="filter-colours-modal-6"
                      />
                      <label
                        className="form-check-label"
                        for="filter-colours-modal-6"
                      ></label>
                    </div>{" "}
                  </div>
                </div>
              </div>
              {/* <!-- / Colour Filter --> */}
            </div>
            {/* <!-- / Filters--> */}

            {/* <!-- Filter Button--> */}
            <div className="border-top pt-3">
              <a
                href="#"
                className="btn btn-dark mt-2 d-block hover-lift-sm hover-boxshadow"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                Done
              </a>
            </div>
            {/* <!-- /Filter Button--> */}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const mapStateToProps = (state) => ({
  categoryFilterPath: state.categoryReducer.category_filter_path,
  productList: state.categoryReducer.product_list,
  productCount: state.categoryReducer.product_count,
  pathKeyword: state.categoryReducer.path_keyword,
  parentPathKeyword: state.categoryReducer.parent_path_keyword,
  selectedTab: state.categoryReducer.selected_tab,
  filterFacets: state.categoryReducer.filter_facets,
  ratingFilter: state.categoryReducer.rating_filter,
  stockFilter: state.categoryReducer.category_data.stock_filter,
  priceWithCurrency: state.categoryReducer.price_with_currency,
  filters: state.categoryReducer.category_data.filters,
  sorts: state.categoryReducer.category_data.sorts,
  categories: state.categoryReducer.category_data.categories,
  page: state.categoryReducer.category_data.page,
  handpickedIds: state.categoryReducer.category_data.handpicked_ids,
  randomString: state.categoryReducer.category_data.random_string,
  showLimit: state.categoryReducer.category_data.show_limit,
  singleStoreAlert: state.categoryReducer.category_data.single_store_alert,
  bandhaniAlert: state.categoryReducer.category_data.bandhani_alert,
  alertThaanDispatch: state.categoryReducer.category_data.alert_thaan_dispatch,
  productTotal: state.categoryReducer.category_data.product_total,
  metaTitle: state.categoryReducer.category_data.meta_title,
  metaDescription: state.categoryReducer.category_data.meta_description,
  metaKeywords: state.categoryReducer.category_data.meta_keywords,
  menus: state.categoryReducer.category_data.menus,
  categoriesNameObj: state.categoryReducer.category_data,
  actions: bindActionCreators(
    product_listData,
    product_pagination_listData,
    CategoryFilterPathSuccess,
    CategoryPathKeywordSuccess,
    getFilterData
  ),
});

export default connect(mapStateToProps)(Category);
