import axios from 'axios';
import { BASE_URL } from '../app/constants';
import custom from '../app/custom';
import { getConfig } from './common';
import { handleSuccess, handleErrorWithCode, handleAllErrorWithCodeVal } from './responseHandler';


// class ProductDetailApi {

// static product_detail(product_id, customer_id, customer_access_token, cart_session_id, wishlist_session_id) {
//   return fetch(Api.api_url + 'api/product/getProductDetails/' + product_id + '&customer_id=' + customer_id + '&customer_access_token=' + customer_access_token + '&cart_session_id=' + cart_session_id + '&wishlist_session_id=' + wishlist_session_id).then(response => {
//     return response.json();
//   }).catch(error => {
//     return error;
//   });
// }     

export async function productDetail(product_id) {
  var customer_id = custom.getCookie('customer_id');
  var customer_access_token = custom.getCookie('customer_access_token');
  var cart_session_id = custom.getCookie('cart_session_id');
  var wishlist_session_id = custom.getCookie('wishlist_session_id');
  const url = `${BASE_URL}api/product/getProductDetails/${product_id}&customer_id=${customer_id}&customer_access_token=${customer_access_token}&cart_session_id=${cart_session_id}&wishlist_session_id=${wishlist_session_id}`;
  try {
    let result = await axios.get(url, getConfig());
    if (Number(result.status) !== 200) {
      throw handleAllErrorWithCodeVal(result.data);
    }
    return handleSuccess(result.data);
  } catch (err) {
    throw handleErrorWithCode(err);
  }
}

//    static related_products(product_id, seller_id) {
//   return fetch(Api.api_url + 'api/product/getRelatedProducts/' + product_id + '/' + seller_id).then(response => {
//     return response.json();
//   }).catch(error => {
//     return error;
//   });
// }

//   static ask_question(formData) {

//   return fetch(Api.api_url + 'api/product/askQuestion',
//     {
//       method: "POST",
//       body: formData
//     }
//   ).then(response => {
//     return response.json();
//   }).catch(error => {
//     return error;
//   });
// } 


