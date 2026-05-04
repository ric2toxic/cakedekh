/* eslint-disable no-unused-vars */
/* eslint-disable no-useless-catch */
/* eslint-disable import/prefer-default-export */
import axios from 'axios';
import { BASE_URL } from '../app/constants';
// import { handleSuccess, handleErrorWithCode } from './responseHandler';
import { getConfig } from './common';




// export async function banner2(preferences) {
//     const url = `${BASE_URL}api/home/banner&preferences=${preferences}`;
//     try {
//         let result = await axios.get(url, getConfig());
//         if (Number(result.data.status) !== 1) {
//             throw (result.data.message);
//         }
//         return handleSuccess(result.data);
//     } catch (err) {
//         throw handleErrorWithCode(err);
//     }
// }


export async function banner(preferences) {
    const result_data = {
        "statusCode": 200,
        "message": "data fatch successfully",
        "data": {
            "banners": [
                {
                    "banner_id": "17",
                    "title": "End Of Season Sale",
                    "target_blank": "0",
                    "link": "https://www.wholesalebox.in/category&search=I28_JP#!filter=&price_filter=&option=&sort=sort_order&order=ASC&rating_filter=&search=I28_JP&stock_filter=0",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/I28_JP/WhatsApp Image 2022-12-29 at 15.41.31.jpeg",
                    "img_width": "1000",
                    "img_height": "375"
                },
                {
                    "banner_id": "17",
                    "title": "Franchisee",
                    "target_blank": "0",
                    "link": "#",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/FranNewDesktop.png",
                    "img_width": "1000",
                    "img_height": "375"
                },
                {
                    "banner_id": "17",
                    "title": "Stock Lots",
                    "target_blank": "0",
                    "link": "https://www.wholesalebox.in/footwear-lots#!filter=&price_filter=&option=&sort=p.date_added&order=DESC&rating_filter=&search=&stock_filter=0&last_filter_action=false",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/78.jpg",
                    "img_width": "1000",
                    "img_height": "375"
                },
                {
                    "banner_id": "17",
                    "title": "kurtis",
                    "target_blank": "0",
                    "link": "https://www.wholesalebox.in/category&search=v191_jp#!filter=&price_filter=&option=&sort=sort_order&order=ASC&rating_filter=&search=v191_jp&stock_filter=0",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/V191_JP/Wholesalebox.jpg",
                    "img_width": "1000",
                    "img_height": "375"
                },
                {
                    "banner_id": "17",
                    "title": "Jaipur Kurtis and Suits",
                    "target_blank": "0",
                    "link": "https://www.wholesalebox.in/category&search=V205_JP#!filter=&price_filter=&option=&sort=sort_order&order=ASC&rating_filter=&search=P11_JP&stock_filter=0",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/P11_JP/festive-Sale.png",
                    "img_width": "1000",
                    "img_height": "375"
                },
                {
                    "banner_id": "17",
                    "title": "Jaipuri Kurtis",
                    "target_blank": "0",
                    "link": "https://www.wholesalebox.in/category&search=j01_jp#!filter=&price_filter=&option=&sort=sort_order&order=ASC&rating_filter=&search=j01_jp&stock_filter=0",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/J01_JP/diwali Collection (1).png",
                    "img_width": "1000",
                    "img_height": "375"
                },
                {
                    "banner_id": "17",
                    "title": "Jaipur Kurtis",
                    "target_blank": "0",
                    "link": "https://www.wholesalebox.in/category&search=v205_jp#!filter=&price_filter=&option=&sort=sort_order&order=ASC&rating_filter=&search=v205_jp&stock_filter=0",
                    "image": "https://d36qiqd7gl7e25.cloudfront.net/img/dw=1000,dh=375,q=90/catalog/V205_JP/V205_JP.jpg",
                    "img_width": "1000",
                    "img_height": "375"
                }
            ]
        },
        "totalRecord": null,
        "userSession": null
    }
    return result_data;
}
