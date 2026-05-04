/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-catch */
/* eslint-disable import/prefer-default-export */
import axios from 'axios';
import { BASE_URL } from '../app/constants';
import { handleSuccess, handleErrorWithCode, handleAllErrorWithCodeVal } from './responseHandler';
import { getConfig } from './common';




export async function wishListProductApi(customer_id, customer_access_token) {
    const url = `${BASE_URL}api/wishlist/getList&customer_id=${customer_id}&customer_access_token=${customer_access_token}`;
    try {
        let result = await axios.get(url, getConfig());
        if (Number(result.status) !== 200) {
            throw (result.message);
        }

        if (Number(result.data.statusCode) !== 200) {
            throw handleAllErrorWithCodeVal(result.data);
        }

        return handleSuccess(result.data);
    } catch (err) {
        throw handleErrorWithCode(err);
    }
}



