// eslint-disable-next-line no-unused-vars
import logo from './logo.svg';
// import './App.css';

import React, { Suspense, lazy } from 'react';
import './App.css';
// eslint-disable-next-line no-unused-vars
// import { BrowserRouter,Route, Switch, Redirect } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { BrowserRouter, Route, Switch, Redirect } from 'react-router-dom';

// eslint-disable-next-line no-unused-vars
import { BASE_PATH, IS_MAITENANCE_MODE_ENABLED } from './app/constants';
import AuthenticationRoute from './routes/AuthenticationRoute';
import PrivateRoute from './routes/PrivateRoute';
import LoadingIndicator from './components/loadingIndicator/LoadingIndicator';
import LoginScreen from './features/authentication/LoginScreen';

import NotFound from './components/NotFound';
import Maintenance from './Maintenance';
import custom from './app/custom';


const Dashboard = lazy(() => import('./features/dashboard/Dashboard'));
// const Category = lazy(() => import('./features/category/Category'));
// const Category2 = lazy(() => import('./features/category/Category2'));
const Wishlist = lazy(() => import('./features/wishlist/Wishlist'));
const Catelog = lazy(() => import('./features/catelog/Catelog'));
const ProductDetail = lazy(() => import('./features/productDetail/ProductDetail'));

function App() {

  var token = Math.random().toString(36).substr(2, 16);
  if (!custom.getCookie('cart_session_id')) {
    custom.createCookie('cart_session_id', token, 7);
  }

  if (!custom.getCookie('wishlist_session_id')) {
    custom.createCookie('wishlist_session_id', token, 7);
  }

  if (IS_MAITENANCE_MODE_ENABLED) {
    return (
      <Switch>
        <Route path={`${BASE_PATH}maintenance`} component={Maintenance} />
        <Redirect to={`${BASE_PATH}maintenance`} />
      </Switch>
    );
  }
  return (
    <main>
      {/* <ScrollToTop /> */}
      {/* // <Header /> */}
      <Suspense fallback={<LoadingIndicator />}>
        <Switch>
          <PrivateRoute path={`${BASE_PATH}wishlist`} component={Wishlist} />

          {/* // <PrivateRoute path={BASE_PATH} component={Listofcompanies} exact />
                     <PrivateRoute path={`${BASE_PATH}user-management/:userId`} component={UserProfile} />
             */}

          {/* // without login URLs */}
          <AuthenticationRoute path={`${BASE_PATH}`} component={Dashboard} exact />
          <AuthenticationRoute path={`${BASE_PATH}login`} component={LoginScreen} exact />

          <AuthenticationRoute exact path={BASE_PATH + "category/:path"} component={Catelog} />
          <AuthenticationRoute exact path={BASE_PATH + "category/:path/:path2"} component={Catelog} />
          <AuthenticationRoute path={`${BASE_PATH}cad/:categoryId`} component={Catelog} />

          <AuthenticationRoute exact path={BASE_PATH + "p/:product_id"} component={ProductDetail} />
          <Route path={`${BASE_PATH}maintenance`}>
            {!IS_MAITENANCE_MODE_ENABLED ? <Redirect to={BASE_PATH} /> : <Maintenance />}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </main>
  );
}

export default App;
