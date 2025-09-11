const MASTER_CONFIG = `${process.env.NEXT_PUBLIC_MASTER_CONFIG}/`;
const LEAD_SERVICE = `${process.env.NEXT_PUBLIC_LEAD}/lead`;
const AUTH_SERVICE = `${process.env.NEXT_PUBLIC_AUTH}/auth`;
const MASTER_CONFIG_V1 = `${process.env.NEXT_PUBLIC_MASTER_CONFIG_V1}`;
const UNDERWRITING = `${process.env.NEXT_PUBLIC_UNDERWRITING}`;
const OFFERS_URL = `${process.env.NEXT_PUBLIC_OFFER}`;
const ACCOUNT_V1 = `${process.env.NEXT_PUBLIC_ACCOUNT_V1}`;

export const did = '05080095516537368704280141537360914412301670571511763';
export const bn = '123';

export const BASIC_TOKEN =
  'Basic UXFwd2RaNlZiVGtOcG0wRmtYc2NDekd5ZDY6VzRwcW9YUndKN2RzeUczejh3dWd5OEJERDd2SHZy';

export const BASIC_TOKEN_V1 = 'Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=';

export const WORKFLOW_NAMES = `${MASTER_CONFIG}workflow/old/`;
export const PAGE_CONSTANTS = `${MASTER_CONFIG}page/`;
export const USER_PROFILE_SAVE = `${LEAD_SERVICE}/userProfileStage/submit?userProfileId=`;
export const GET_PAGE = `${LEAD_SERVICE}/userProfileStage/page`;
export const SEND_OTP = `${AUTH_SERVICE}/sendOTP`;
export const VERIFY_OTP = `${AUTH_SERVICE}/login`;
export const CHECK_ACCOUNT_V2 = `${process.env.NEXT_PUBLIC_AUTH}/account`;
export const CHECK_ACCOUNT = `${process.env.NEXT_PUBLIC_AUTH_V1}/account`;
export const NET_BANKING = `${process.env.NEXT_PUBLIC_UNDERWRITING_V1}/underwriting/bank-statement?userId=`;
export const DOC_UPLOAD_URL = `${process.env.NEXT_PUBLIC_USER_V1}/user/document/upload`;
export const DOC_UPLOAD_URL_MANUAL_KYC = `${process.env.NEXT_PUBLIC_USER_V1}/user/document/upload/profile/stage`;
export const DELETE_DOC_URL = `${process.env.NEXT_PUBLIC_USER_V1}/user/document`;
export const DELETE_DOC_URL_MANUAL_KYC = `${process.env.NEXT_PUBLIC_USER_V1}/user/document/profile/stage`;
export const SUBMIT_ITR_FORM = `${process.env.NEXT_PUBLIC_UNDERWRITING_V1}/underwriting/scoreme/report`;
export const GST_ANALYSIS = `${process.env.NEXT_PUBLIC_UNDERWRITING_V1}/underwriting/scoreme`;
export const UPDATE_LOI_STATUS = `${process.env.NEXT_PUBLIC_USER_V1}/user/loi`;
export const UPDATE_ENACH = `${process.env.NEXT_PUBLIC_USER_V1}/user/mandate?userId=`;
export const UPDATE_ESIGN = `${process.env.NEXT_PUBLIC_USER_V1}/user/esign?userId=`;
export const UPDATE_KFS_ESIGN = `${process.env.NEXT_PUBLIC_USER_V1}/user/kfs/esignStatus?userId=`;
export const VERIFY_BANK = `${process.env.NEXT_PUBLIC_USER_V1}/user/kyc/bank`;
export const UPDATE_BANK = `${process.env.NEXT_PUBLIC_ACCOUNT_V1}/account/bank`;
export const PAYMENTS_API = `${process.env.NEXT_PUBLIC_ACCOUNT_V1}/account/payment/v1/pay`;
export const REFRESH_TOKEN = `${AUTH_SERVICE}/refreshToken`;
export const REFRESH_TOKEN_V1 = `${process.env.NEXT_PUBLIC_AUTH_V1}/oauth/token`;

export const PIN_CODE = `${MASTER_CONFIG_V1}/pincode/`;
export const VALIDATE_GST = `${MASTER_CONFIG_V1}/kyc/validate/gst?gstin=`;
export const VALIDATE_PAN = `${MASTER_CONFIG_V1}/kyc/validate/pan/v3`;

export const MASTER_BANK_V1 = `${MASTER_CONFIG_V1}/kyc/validate/bank`;
export const VALIDATE_IFSC_V1 = `${MASTER_CONFIG_V1}/kyc/validate/ifsc?ifsc=`;
export const UPDATE_KYC = `${process.env.NEXT_PUBLIC_USER_V1}/user/kyc/digio/workflow`;
export const MANUAL_KYC_UPDATE = `${LEAD_SERVICE}/promoter/ckyc/digital/kyc`;

export const GET_BANK_DETAILS = `${process.env.NEXT_PUBLIC_ACCOUNT_V1}/account/bank/`;
export const ALL_PRODUCTS = `${LEAD_SERVICE}/dashboard/product`;

export const HOME_PAGE_LAYOUT = `${process.env.NEXT_PUBLIC_MASTER_CONFIG_V1}/layout/page`;
export const CREATE_LEAD = `${process.env.NEXT_PUBLIC_LEAD_V1}/lead/create`;
export const GET_EXISTING_LEAD = `${process.env.NEXT_PUBLIC_LEAD_V1}/lead/exists`;
export const VALIDATE_PAN_MASTER = `${process.env.NEXT_PUBLIC_MASTER_CONFIG_V1}/kyc/validate/pan`;
export const GET_SUBTYPE_USER = `${process.env.NEXT_PUBLIC_MASTER_CONFIG_V1}/user/`;
export const GET_RECHARGE_CIRCLES = `${process.env.NEXT_PUBLIC_MASTER_CONFIG_V1}/recharge/circles`;
export const GET_ALL_OPERATORS = `${process.env.NEXT_PUBLIC_MASTER_CONFIG_V1}`;

export const BILL_SESSION = `${MASTER_CONFIG_V1}/bill/session`;
export const BILL_SESSION_PATCH = `${MASTER_CONFIG_V1}/pg/pay`;
export const GET_PLAN_TYPE = `${MASTER_CONFIG_V1}/recharge/planTypes`;
export const GET_RECHARGE_PLAN = `${MASTER_CONFIG_V1}/recharge/plans`;
export const GET_PREV_BILLS = `${MASTER_CONFIG_V1}/user`;

export const COMMON_API = `${MASTER_CONFIG_V1}/common`;
export const GET_EDUCATION_INSTITUTE = `${MASTER_CONFIG_V1}/layout/education/meta`;
export const BILL_FETCH_API = `${MASTER_CONFIG_V1}/user`;
export const GET_ALL_COUPONS = `${MASTER_CONFIG_V1}/coupon/offer/active`;

export const BUY_COUPON = `${process.env.NEXT_PUBLIC_USER_V1}/user/myCoupon`;
export const ALL_MY_COUPON = `${process.env.NEXT_PUBLIC_USER_V1}/user/myCoupon/search`;
export const GET_COUPON_BY_ID = `${MASTER_CONFIG_V1}/coupon`;
export const EASE_BUZZ_PG = `${process.env.NEXT_PUBLIC_ACCOUNT_V1}/account/pg/pay`;

export const GET_HISTORY_DETAILS = `${MASTER_CONFIG_V1}/bill/session/id/`;
export const GET_HISTORY_LIST = `${MASTER_CONFIG_V1}/user/bill/transaction`;
export const LOG_OUT = `${process.env.NEXT_PUBLIC_AUTH_V1}/auth/oauth/logout`;

export const GET_BRAND_BY_ID = `${MASTER_CONFIG_V1}/coupon/brand/categoryId`;
export const GET_COUPONS_BY_BRAND = `${MASTER_CONFIG_V1}/coupon/brandId`;
export const GET_WALLET_BY_ACCOUNT_ID = `${process.env.NEXT_PUBLIC_LEAD}/lead/dashboard/wallet`;

export const GET_PROFILE_BY_PRODUCT = `${process.env.NEXT_PUBLIC_LEAD}/lead/userProfile/all/product`;
export const CREATE_PROFILE = `${LEAD_SERVICE}/userProfile/default`;
export const GET_PROFILE_DATA = `${process.env.NEXT_PUBLIC_LEAD}/lead/dashboard/profile`;
export const SEND_PROMOTER_OTP = `${LEAD_SERVICE}/promoter/ckyc/otp`;
export const VERIFY_PROMOTER_OTP = `${LEAD_SERVICE}/promoter/ckyc/verify/otp`;

export const NOTIFICATION_LEADS = `${process.env.NEXT_PUBLIC_LEAD}/lead/notifications`;

export const GET_COUPONS_OFFERS = `${MASTER_CONFIG_V1}/coupon/promocode/offers`;
export const GET_COUPONS_DISCOUNT = `${MASTER_CONFIG_V1}/coupon/promocode`;
export const GET_CIBIL = `${UNDERWRITING}/underwriting/cibil/soft/cibil`;
export const GET_CIBIL_SCORE = `${UNDERWRITING}/underwriting/cibil/soft/score`;

export const GET_ANCHOR_LIMIT_DETAILS = `${process.env.NEXT_PUBLIC_ACCOUNT_V1}/account/anchor/dashboard/retailer/limit/statistics?userId=`;
export const GET_ANCHOR = `${MASTER_CONFIG_V1}/anchorConfig/anchorId/`;
export const GET_ANCHOR_STATUS = `${process.env.NEXT_PUBLIC_USER_V1}/user/anchor/dashboard/retailer/status-wise?userId=`;
export const GET_ANCHOR_STATICS = `${process.env.NEXT_PUBLIC_USER_V1}/user/anchor/dashboard/retailer/statistics`;

export const REGISTER_COMPLAINT = `${MASTER_CONFIG_V1}/user`;

// promocode apis
export const GET_COUPON_CONTEXT_ATT = `${OFFERS_URL}coupon/context/attributes`;
export const GET_COUPON_CONTEXT = `${OFFERS_URL}coupon/context`;
export const CREATE_COUPON = `${OFFERS_URL}coupon`;
export const DELETE_COUPON = `${OFFERS_URL}coupon/delete`;
export const GET_PRIMARY_CONSTRAINTS = `${OFFERS_URL}coupon/primaryConstraints`;
export const GET_PRIMARY_CONSTRAINTS_ATTRIBUTES = `${OFFERS_URL}coupon/primaryConstraints/attributes`;
export const GET_CART_CONSTRAINTS = `${OFFERS_URL}coupon/cartConstraints`;
export const GET_CART_CONSTRAINTS_ATTRIBUTES = `${OFFERS_URL}coupon/cartConstraints/attributes`;
export const PROMOCODE = `${OFFERS_URL}coupon/search`;
export const CREATE_PROMOCODE = `${OFFERS_URL}coupon/code`;
export const UPDATE_PROMOCODE = `${OFFERS_URL}coupon`;

// vouchers apis
// export const CATEGORIES_SEARCH = `${OFFERS_URL}voucher/category/search`;
export const VOUCHER_ORDER = `${OFFERS_URL}v2/client/coupon/voucher`;
// export const DOWNLOAD_VOUCHER = `${OFFERS_URL}voucher`;
// export const GET_CATEGORY = `${OFFERS_URL}voucher/subCategories`;
export const SKU_SEARCH = `${OFFERS_URL}product/search`;

export const SEARCH_VOUCHER_ORDER = `${OFFERS_URL}order/search`;
export const DOWNLOAD_VOUCHER_BY_ID = `${OFFERS_URL}v2/client/coupon/voucher`;
// export const TOGGLE_VOUCHER_CAT = `${OFFERS_URL}category/toggle`;
// export const TOGGLE_VOUCHER_PROD = `${OFFERS_URL}voucher/toggle`;
// export const SYNC_VOUCHER = `${OFFERS_URL}voucher/sync`;
// export const SYNC_ORDER = `${OFFERS_URL}voucher/order/sync`;
export const CREATE_VOUCHER_PRODUCT = `${OFFERS_URL}product`;

export const GET_DASHBOARD_ANALYTICS = `${OFFERS_URL}dashboard/summary`;
export const GET_DASHBOARD_TABLE = `${OFFERS_URL}dashboard/transaction?query=&page=0&size=5`;

export const TOTAL_WALLET = `${LEAD_SERVICE}/dashboard/all/wallet?accountId=`;

export const SCHEDULE_PAYMENTS = `${ACCOUNT_V1}/account/payment/loans`;

export const BILL_NOTIFICATION = `${MASTER_CONFIG_V1}/notifications`;
export const MARK_READ_NOTIFICATION = `${MASTER_CONFIG_V1}/notifications/markAsRead`;
export const GET_BILL_DETAILS = `${MASTER_CONFIG_V1}/user`;
export const BILL_CHECK_STATUS = `${MASTER_CONFIG_V1}/mobikwik/transaction/status/`;
export const OUR_VOUCHER = `${process.env.NEXT_PUBLIC_MASTER}/layout/page`;
export const GET_BRAND_CATEGORY = `${process.env.NEXT_PUBLIC_MASTER}/coupon/category/active`;
export const GET_BRAND_VOUCHER = `${process.env.NEXT_PUBLIC_MASTER}/coupon/brand/search`;
export const GET_DISCOUNT_VOUCHER = `${MASTER_CONFIG_V1}/coupon/promocode/offers`;
export const GET_FLASH_OFF = `${MASTER_CONFIG_V1}/coupon/promocode`;
