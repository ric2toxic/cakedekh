import * as actionType from './ActionType';
import { banner } from '../api/bannerApi';
import custom from '../app/custom';

export function bannerData() {
  return function (dispatch) {
    var preferences = custom.getCookie('preferences');
    return banner(preferences).then(response => {
      dispatch(BannerSuccess(response.data));
    }).catch(error => {
      throw (error);
    });
  };
}

export function BannerSuccess(banner) {
  return { type: actionType.BANNER_SUCCESS, banner };
}