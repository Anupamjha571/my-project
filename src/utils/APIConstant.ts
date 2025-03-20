const MASTER_CONFIG = `${process.env.NEXT_PUBLIC_MASTER_CONFIG}/`;
const LEAD_SERVICE = `${process.env.NEXT_PUBLIC_LEAD}/lead`;
const AUTH_SERVICE = `${process.env.NEXT_PUBLIC_AUTH}/auth`;

export const WORKFLOW_NAMES = `${MASTER_CONFIG}workflow/old/`;
export const PAGE_CONSTANTS = `${MASTER_CONFIG}page/`;
export const USER_PROFILE_SAVE = `${LEAD_SERVICE}/userProfileStage/submit?userProfileId=`;
export const GET_PAGE = `${LEAD_SERVICE}/userProfileStage/page`;
export const SEND_OTP = `${AUTH_SERVICE}/sendOTP`;
export const VERIFY_OTP = `${AUTH_SERVICE}/login`;
export const CHECK_ACCOUNT = `${AUTH_SERVICE}/account`;
