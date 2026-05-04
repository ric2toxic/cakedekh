import express_gst_logo from "./logo.svg"

export const domain_cobrand_mapping = [
    {
        id: 1,
        domin: "localhost",
        domin_name: "Express GST",
        logo_path: express_gst_logo,
        base_url: "http://13.235.0.206/gst",
        base_path: "/",
    },
    {
        id: 2,
        domin: "13.235.0.206",
        domin_name: "Express GST",
        logo_path: express_gst_logo,
        base_url: "http://13.235.0.206/gst",
        base_path: "/gstdev/",
    },
    {
        id: 3,
        domin: "expressgst.com",
        domin_name: "Express GST",
        logo_path: express_gst_logo,
        base_url: "https://app.expressgst.com",
        base_path: "/app/",
    }
];

export const SITE_NAME = "Express GST";
export const API_BASE_URL = "http://www.cddemo.in/";
export const SITE_BASE_PATH = "/";
export const IN_MAINTENANCE_MODE = false;
export const MAINTENANCE_MESSAGE = "We are doing important maintenance work on the website and will be back shortly.<br /> We apologise for any inconvenience caused. If you need to get in teuch with us";

// export const PROFESSIONAL_SILVER_PAYMENT = "https://rzp.io/l/nhSOlGe";
// export const PROFESSIONAL_GOLD_PAYMENT = "https://rzp.io/l/E4DtznQjv";
// export const PROFESSIONAL_PLATINUM_PAYMENT = "https://rzp.io/l/kpyIoCyvD";
// export const PROFESSIONAL_DIAMOND_PAYMENT = "https://rzp.io/l/1zQX60AP";


// export const CORPORATE_GOLD_PAYMENT = "https://rzp.io/l/m4fSACjK1p";
// export const CORPORATE_PLATINUM_PAYMENT = "https://rzp.io/l/bo5pBN1p";
// export const CORPORATE_DIAMOND_PAYMENT = "https://rzp.io/l/IYNGI7s";
