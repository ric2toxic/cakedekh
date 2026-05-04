import axios from 'axios';
import { BASE_URL } from '../app/constants';
import { handleSuccess, handleErrorWithCode, handleAllErrorWithCodeVal } from './responseHandler';
import { getConfig } from './common';

export async function getFilterDataApi(filter_data) {
    const url = `${BASE_URL}api/category/filter&${filter_data}`;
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


export async function productListApi(filter_data) {
    const url = `${BASE_URL}api/category/product_list&${filter_data}`;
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

