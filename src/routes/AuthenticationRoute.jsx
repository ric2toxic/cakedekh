/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/prop-types */

/**
 * If user accessing login or signup pages. 
 * But user is already logged in then we will redirect the user to Home page.
 */
import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { BASE_PATH } from '../app/constants';
import { isTokenValid } from '../utils/UtilityFunctions';

const AuthenticationRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={(props) => (
      !isTokenValid()
        ? <Component {...props} />
        : <Redirect to={`${BASE_PATH}`} />
    )}
  />
);

export default AuthenticationRoute;
