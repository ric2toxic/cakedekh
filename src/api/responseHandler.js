/* eslint-disable import/prefer-default-export */
import history from '../app/history';
import { BASE_PATH } from '../app/constants';
import { saveRedirectUrl } from '../utils/UtilityFunctions';




export function handleSuccess(response) {
  if (response.header) {
    // setHeaderValues({ ...response.header, gst_number: response.header.gst_number });
  }
  return response;
}

export function handleAllSuccess(response) {
  // setHeaderValues({ ...response.header, ...response.data, gst_number: response.header.gst_number });
  return response;
}

export function getFirstError(errors) {
  if (typeof errors === 'undefined') {
    return "Unkown Error";
  }
  if (typeof errors === 'string') {
    return errors;
  }
  if (Array.isArray(errors)) {
    return getFirstError(errors[0]);
  }

  const newError = errors[Object.keys(errors)[0]];
  return getFirstError(newError);
}

export function getFirstErrorWithCode(errors) {
  if (typeof errors === 'string') {
    return {
      code: 200,
      message: errors,
    };
  }
  if (Array.isArray(errors)) {
    return {
      code: 200,
      message: errors[0],
    };
  }

  const newError = errors[Object.keys(errors)[0]];
  return getFirstErrorWithCode(newError);
}

export function handleError(err) {
  if (typeof err === 'string') {
    return err;
  }

  if (!err.response) return err;

  if (err.response.status === 401) {
    localStorage.removeItem('kdksoft-token');
    saveRedirectUrl();
    if (err.response.data) {
      // setAppDataValues({ authError: getFirstError(err.response.data.errors) });
    }

    history.push(`${BASE_PATH}login`);
  }

  if (err.response.status === 403) {
    history.push(`${BASE_PATH}`);
  }

  if (err.response.status === 500) {
    return 'Something went wrong. Please try again after sometime!';
  }

  if (err.response.data) {
    return getFirstError(err.response.data.errors);
  }
  return err;
}

export function handleErrorWithCode(err) {
  if (typeof err === 'undefined') {
    return {
      code: 500,
      message: "Unkown Error",
    };
  }

  if (typeof err === 'string') {
    return {
      code: 200,
      message: err,
    };
  }

  if (!err.response) {
    return {
      code: 500,
      message: err.toString(),
    };
  }

  if (err.response.status === 401) {
    localStorage.removeItem('kdksoft-token');
    saveRedirectUrl();
    if (err.response.data) {
      // setAppDataValues({ authError: getFirstError(err.response.data.errors) });
    }
    history.push(`${BASE_PATH}login`);
  }

  if (err.response.status === 403) {
    history.push(`${BASE_PATH}`);
  }

  if (err.response.status === 500) {
    return {
      code: 500,
      message: 'Something went wrong. Please try again after sometime!',
    };
  }

  if (err.response.data) {
    return {
      code: err.response.status,
      message: getFirstError(err.response.data.errors),
      errors: err.response.data.errors
    };
  }
  if (err.response.status === 900) {
    localStorage.removeItem('kdksoft-token');
    saveRedirectUrl();
    if (err.response.data) {
      // setAppDataValues({ authError: getFirstError(err.response.data.errors) });
    }
    history.push(`${BASE_PATH}login`);
  }

  return {
    code: 500,
    message: err.toString(),
  };
}

export function handleAllErrorWithCode(err) {
  if (typeof err === 'string') {
    return {
      code: 200,
      message: err,
    };
  }

  if (!err.response) {
    return {
      code: 500,
      message: err.toString(),
    };
  }

  if (err.response.status === 401) {
    localStorage.removeItem('kdksoft-token');
    saveRedirectUrl();
    history.push(`${BASE_PATH}login`);
  }

  if (err.response.status === 403) {
    history.push(`${BASE_PATH}`);
  }

  if (err.response.status === 500) {
    return {
      code: 500,
      message: 'Something went wrong. Please try again after sometime!',
    };
  }

  if (err.response.data) {
    return {
      code: err.response.status,
      errors: err.response.data.errors,
      status: err.response.data.status,
    };
  }

  return {
    code: 500,
    message: err.toString(),
  };
}

export function handlePublicURLError(err) {
  if (typeof err === 'string') {
    return {
      code: 200,
      message: err,
    };
  }

  if (!err.response) {
    return {
      code: 500,
      message: err.toString(),
    };
  }

  if (err.response.status === 500) {
    return {
      code: 500,
      message: 'Something went wrong. Please try again after sometime!',
    };
  }

  if (err.response.data) {
    return {
      code: err.response.status,
      message: getFirstError(err.response.data.errors),
      errors: err.response.data.errors
    };
  }

  return {
    code: 500,
    message: err.toString(),
  };
}

export function handleAllErrorWithCodeVal(errCode) {

  if (errCode.statusCode === 900) {
    // localStorage.removeItem('kdksoft-token');
    saveRedirectUrl();
    history.push(`${BASE_PATH}login`);
  }
  return {
    code: 500,
    message: errCode.message,
  };
}