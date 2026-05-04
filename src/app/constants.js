/* eslint-disable import/prefer-default-export */
const {
  API_BASE_URL,
  SITE_BASE_PATH,
  IN_MAINTENANCE_MODE = false,
  MAINTENANCE_MESSAGE = "",
  CLIENT_2A_2B_RECO_SCHEDULE_DAY = 20,
  CORPORATE_PLAN_SUBSCRIBER_TEL = "",
  RAZORPAY_KEY = "",
} = require("../config");

export const BASE_URL = API_BASE_URL;
export const BASE_PATH = SITE_BASE_PATH;
export const IS_MAITENANCE_MODE_ENABLED = IN_MAINTENANCE_MODE;
export const MAINTENANCE_MESSAGE_TO_SHOW = MAINTENANCE_MESSAGE;


export const CLIENT_2A_2B_RECO_SCHEDULE_DAY_NUMBER = CLIENT_2A_2B_RECO_SCHEDULE_DAY;
export const CORPORATE_PLAN_SUBSCRIBER_TEL_NUMBER = CORPORATE_PLAN_SUBSCRIBER_TEL;
export const RAZORPAY_PAYMENT_KEY = RAZORPAY_KEY;

export const initialHeaderData = {
  deductor_name: '',
  tan: '',
  company_name: '',
  gst_number: '',
  financial_year_formatted: '',
  quarter: '',
  form_type: '',
  full_name: '',
  user_role: '',
  registration_type: '',
  start_fy: '',
  gstr_filed_status: {}
};

export const quarterListForMulti = [{ label: "Apr - Jun", value: 'Q1' }, { label: "Jul - Sep", value: 'Q2' }, { label: "Oct - Dec", value: 'Q3' }, { label: "Jan - Mar", value: 'Q4' }];

export const monthListForMulti = [
  { label: "Apr", value: 'APR' },
  { label: "May", value: 'MAY' },
  { label: "Jun", value: 'JUN' },
  { label: "Jul", value: 'JUL' },
  { label: "Aug", value: 'AUG' },
  { label: "Sep", value: 'SEP' },
  { label: "Oct", value: 'OCT' },
  { label: "Nov", value: 'NOV' },
  { label: "Dec", value: 'DEC' },
  { label: "Jan", value: 'JAN' },
  { label: "Feb", value: 'FEB' },
  { label: "Mar", value: 'MAR' }
];

export const INVOICE_TYPES = [
  { label: "Regular", value: 'REGULAR' },
  { label: "Sez supplies with payment", value: 'SEZ_WITH_PAYMENT' },
  { label: "Sez supplies without payment", value: 'SEZ_WITHOUT_PAYMENT' },
  { label: "Deemed Exp", value: 'DEEMED_EXP' },
  { label: "Intra state supplies attracting IGST", value: 'INTRA_STATE_IGST' }
];

export const TAX_RATES = [
  { label: "0.00%", value: "0.00" },
  { label: "0.10%", value: "0.10" },
  { label: "0.25%", value: "0.25" },
  { label: "1.00%", value: "1.00" },
  { label: "1.50%", value: "1.50" },
  { label: "3.00%", value: "3.00" },
  { label: "5.00%", value: "5.00" },
  { label: "7.50%", value: "7.50" },
  { label: "12.00%", value: "12.00" },
  { label: "18.00%", value: "18.00" },
  { label: "28.00%", value: "28.00" }
];

export const PLACE_OF_SUPPLY_LIST = [
  { label: "01-Jammu and Kashmir", value: "01" },
  { label: "02-Himachal Pradesh", value: "02" },
  { label: "03-Punjab", value: "03" },
  { label: "04-Chandigarh", value: "04" },
  { label: "05-Uttarakhand", value: "05" },
  { label: "06-Haryana", value: "06" },
  { label: "07-Delhi", value: "07" },
  { label: "08-Rajasthan", value: "08" },
  { label: "09-Uttar Pradesh", value: "09" },
  { label: "10-Bihar", value: "10" },
  { label: "11-Sikkim", value: "11" },
  { label: "12-Arunachal Pradesh", value: "12" },
  { label: "13-Nagaland", value: "13" },
  { label: "14-Manipur", value: "14" },
  { label: "15-Mizoram", value: "15" },
  { label: "16-Tripura", value: "16" },
  { label: "17-Meghalaya", value: "17" },
  { label: "18-Assam", value: "18" },
  { label: "19-West Bengal", value: "19" },
  { label: "20-Jharkhand", value: "20" },
  { label: "21-Odisha", value: "21" },
  { label: "22-Chattisgarh", value: "22" },
  { label: "23-Madhya Pradesh", value: "23" },
  { label: "24-Gujarat", value: "24" },
  { label: "26-Dadra and Nagar Haveli and Daman and Diu", value: "26" },
  { label: "27-Maharashtra", value: "27" },
  { label: "28-Andhra Pradesh", value: "28" },
  { label: "29-Karnataka", value: "29" },
  { label: "30-Goa", value: "30" },
  { label: "31-Lakshadweep", value: "31" },
  { label: "32-Kerala", value: "32" },
  { label: "33-Tamil Nadu", value: "33" },
  { label: "34-Puducherry", value: "34" },
  { label: "35-Andaman AND Nicobar Islands", value: "35" },
  { label: "36-Telangana", value: "36" },
  { label: "37-Andhra Pradesh", value: "37" },
  { label: "38-Ladakh", value: "38" },
  { label: "97-Other Territory", value: "97" }
];

export const RCM_LIST = [{ value: "Y", label: "Yes" }, { value: "N", label: "No" }];
export const EXPORT_TYPES = [{ value: 'WOPAY', label: 'WOPAY' }, { value: 'WPAY', label: 'WPAY' }];

export const NATURE_OF_DOCUMENTS = [
  { value: 1, label: 'Invoices for outward supply' },
  { value: 2, label: 'Invoices for inward supply from unregistered person' },
  { value: 3, label: 'Revised Invoice' },
  { value: 4, label: 'Debit Note' },
  { value: 5, label: 'Credit Note' },
  { value: 6, label: 'Receipt Voucher' },
  { value: 7, label: 'Payment Voucher' },
  { value: 8, label: 'Refund Voucher' },
  { value: 9, label: 'Delivery Challan for job work' },
  { value: 10, label: 'Delivery Challan for supply on approval' },
  { value: 11, label: 'Delivery Challan in case of liquid gas' },
  { value: 12, label: 'other' }
];

export const UQM_LIST = [
  { value: 'BAG', label: 'BAGS' },
  { value: 'BAL', label: 'BALES' },
  { value: 'BDL', label: 'BUNDLES' },
  { value: 'BKL', label: 'BUCKLES' },
  { value: 'BOU', label: 'BILLION OF UNITS' },
  { value: 'BOX', label: 'BOX' },
  { value: 'BTL', label: 'BOTTLES' },
  { value: 'BUN', label: 'BUNCHES' },
  { value: 'CAN', label: 'CANS' },
  { value: 'CBM', label: 'CUBIC METERS' },
  { value: 'CCM', label: 'CUBIC CENTIMETERS' },
  { value: 'CMS', label: 'CENTIMETERS' },
  { value: 'CTN', label: 'CARTONS' },
  { value: 'DOZ', label: 'DOZENS' },
  { value: 'DRM', label: 'DRUMS' },
  { value: 'GGK', label: 'GREAT GROSS' },
  { value: 'GMS', label: 'GRAMMES' },
  { value: 'GRS', label: 'GROSS' },
  { value: 'GYD', label: 'GROSS YARDS' },
  { value: 'KGS', label: 'KILOGRAMS' },
  { value: 'KLR', label: 'KILOLITRES' },
  { value: 'KME', label: 'KILOMETERS' },
  { value: 'LTR', label: 'LITRES' },
  { value: 'MLT', label: 'MILIMETERS' },
  { value: 'MTR', label: 'METERS' },
  { value: 'MTS', label: 'METRIC TONNES' },
  { value: 'NOS', label: 'NUMBERS' },
  { value: 'PAC', label: 'PACKS' },
  { value: 'PCS', label: 'PIECES' },
  { value: 'PRS', label: 'PAIRS' },
  { value: 'QTL', label: 'QUINTALS' },
  { value: 'ROL', label: 'ROLLS' },
  { value: 'SET', label: 'SETS' },
  { value: 'SQF', label: 'SQUARE FEET' },
  { value: 'SQM', label: 'SQUARE METERS' },
  { value: 'SQY', label: 'SQUARE YARDS' },
  { value: 'TBS', label: 'TABLETS' },
  { value: 'TGM', label: 'TEN GROSS' },
  { value: 'THD', label: 'THOUSANDS' },
  { value: 'TON', label: 'TONNES' },
  { value: 'TUB', label: 'TUBES' },
  { value: 'UGS', label: 'US GALLONS' },
  { value: 'UNT', label: 'UNITS' },
  { value: 'YDS', label: 'YARDS' },
  { value: 'OTH', label: 'OTHERS' },
  { value: 'NA', label: 'NA' }
];

export const SUPPLY_TYPES = [{ value: 'INTER', label: 'Inter State' }, { value: 'INTRA', label: 'Intra State' }];
export const UR_TYPES = [
  { value: 'B2CL', label: 'B2CL' },
  { value: 'EXPWP', label: 'EXPWP' },
  { value: 'EXPWOP', label: 'EXPWOP' }
];
export const GSTR_DOCUMENT_TYPES = [
  { value: 'C', label: 'Credit Note' },
  { value: 'D', label: 'Debit Note' }
];

export const TAX_RATES_WITH_APPLICABLE_RATES = [
  { label: "0.00% (100%)", value: "0-100" },
  { label: "0.10% (100%)", value: "0.1-100" },
  { label: "0.25% (100%)", value: "0.25-100" },
  { label: "1.00% (100%)", value: "1-100" },
  { label: "1.50% (100%)", value: "1.5-100" },
  { label: "3.00% (100%)", value: "3-100" },
  { label: "5.00% (100%)", value: "5-100" },
  { label: "7.50% (100%)", value: "7.5-100" },
  { label: "12.00% (100%)", value: "12-100" },
  { label: "18.00% (100%)", value: "18-100" },
  { label: "28.00% (100%)", value: "28-100" },
  { label: "0.00% (65%)", value: "0-65" },
  { label: "0.10% (65%)", value: "0.1-65" },
  { label: "0.25% (65%)", value: "0.25-65" },
  { label: "1.00% (65%)", value: "1-65" },
  { label: "1.50% (65%)", value: "1.5-65" },
  { label: "3.00% (65%)", value: "3-65" },
  { label: "5.00% (65%)", value: "5-65" },
  { label: "7.50% (65%)", value: "7.5-65" },
  { label: "12.00% (65%)", value: "12-65" },
  { label: "18.00% (65%)", value: "18-65" },
  { label: "28.00% (65%)", value: "28-65" },

];

export const UPLOAD_ACTIVITY_STATUS = [
  { label: "Ready for Upload", value: 'READY', color: 'rgb(51, 105, 30)' },
  { label: "Uploaded on Portal", value: 'UPLOADED', color: '#689e39' },
  { label: "Warning", value: 'WARNING', color: '#ffdb99' },
  { label: "Error", value: 'ERROR', color: '#e57373' }
];

export const MONTH_NUMBER_TO_TEXT = {
  "1": "JAN",
  "2": "FEB",
  "3": "MAR",
  "4": "APR",
  "5": "MAY",
  "6": "JUN",
  "7": "JUL",
  "8": "AUG",
  "9": "SEP",
  "10": "OCT",
  "11": "NOV",
  "12": "DEC"
};
export const SYNC_REATTEMPTS_DAYS = 7;
export const SYNC_THRESHOLD_TS = "07/05/2021 23:59:59";
export const MONTH_NUMBER_TO_FULL_TEXT = {
  "1": "January",
  "2": "February",
  "3": "March",
  "4": "April",
  "5": "May",
  "6": "June",
  "7": "July",
  "8": "August",
  "9": "September",
  "10": "October",
  "11": "November",
  "12": "December"
};
export const POSWISE = ["CORPORATE"];
export const MONTHWISE = ["CA", "CORPORATE"];
export const RATEWISE = ["CA", "CORPORATE"];
export const PARTYWISE = ["CORPORATE"];
export const COMPONENTWISE = ["CA", "CORPORATE"];
export const SECTIONWISE = ["CA", "CORPORATE"];
export const CORPORATE_ONLY_REPORT = "This report is available for Corporate/Enterprise Plan users only. Please contact us, if you wish to upgrade.";
