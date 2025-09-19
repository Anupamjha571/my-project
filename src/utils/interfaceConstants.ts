import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from 'react-hook-form';

import type { LayoutDataInterface } from '@/components/dynamicLayout/layout';

type FormValues = {
  [key: string]: string;
};

export interface Errortype {
  message: string;
  type: string;
}

export interface FormType {
  required: string;
}

export interface FormFieldProps {
  placeholder: string;
  label?: string;
  id?: any;
  errors?: Errortype[];
  register?: any;
  form?: FormType;
  type?: string;
  max?: Date | number;
  onPaste?: () => void;
  errorFields?: boolean;
  span: string;
  disable?: boolean;
  watch: any;
  disabled?: boolean;
  regex?: string;
  regexMessage?: string;
  verified?: boolean;
  isFieldOptional?: string;
}

export interface WithChildren {
  children: React.ReactNode;
}

export interface OnBoardingCardProps extends WithChildren {
  heading: string;
  subHeading: string;
  logo: string;
}

export interface MainForDesktopProps extends WithChildren {
  title: {
    headerText: string;
    subTitle: string;
    logo: string;
  };
  loader: boolean;
}

export interface ToggleButtonProps {
  mainClass?: string;
  knobClass?: string;
  id: string;
  errors: FieldErrors<FormValues>;
  register: UseFormRegister<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
}

export interface FieldsConstantFromApi {
  fieldId: string;
  mandatory: boolean;
  type: string;
  cloneable: boolean;
  label: string;
  placeholder: string;
  sequence: number;
  regex: string;
  defaultValue: string;
  editable: boolean;
  underwritingField: boolean;
  globalField: boolean;
  option?: { label: string; value: string }[];
  value?: {
    userId: string;
    id: string;
    name: string;
    url: string;
    relativeUrl: string;
    docType?: string;
  }[];
  docType: string;
  docCount: number;
  minCount: number;
  disabled: boolean;
  regexMessage?: string;
  accept?: string;
  isOptional?: string;
  hidden?: boolean;
}

export interface OnBoardingProps {
  data: {
    payload: {
      meta: {
        mobile: string;
        pan: string;
        gst: string;
        name: string;
        email: string;
      };
      page: {
        heading: {
          title: string;
          subTitle: string;
          pageLogo: string;
        };
        fields: FieldsConstantFromApi[];
        name: string;
        category: string;
        id: string;
        prvPageId: string;
      };
      digioKycResponse: {
        customer_identifier: string;
        access_token: {
          id: string;
          entity_id: string;
        };
      };
      pageId: string;
      esignUrl: string;
      enachPageUrl: string;
      prvPageId: string;
      prePageEnable: boolean;
      loiSummary: {
        lenderName: string;
        borrowerName: string;
        loanAmount: number;
        tenure: number;
        interestRate: number;
        processingFee: number;
        apr: number;
        durationType: string;
        penalInterest: number;
        primarySecurity: string;
        guaranteePersonal: string;
        securityCheques: string;
        businessCovenants: string;
        paymentDurationOptions: string[];
        businessType: string;
        businessCategory: string;
        liabilityInterestDays: number;
        productAttribute: any;
      };
      staticPageRes: {
        promoterId: string;
        promoterName: string;
        promoterPan: string;
        dob: string;
        mobile: string;
        otpVerified: boolean;
        otpSent: boolean;
        allMatched: boolean;
        digitalKycDone: boolean;
        manualKycDone: boolean;
      }[];
      profileId: string;
      product: string;
      allowSkip: boolean;
    };
  };
  onSubmit?: (() => void) | undefined;
}

export interface AvaliableProductTypes {
  data: {
    id: string;
    productId: string;
    t: string;
    tag: string;
    icon: string;
    st: string;
    type: string;
    subTy: string;
  };
  loading?: boolean;
}

export interface WalletData {
  availableCredit: number;
  creditLimit: number;
  productType: string;
}

export interface ActiveProductTypes {
  data: {
    id: string;
    productId: string;
    title: string;
    icon: string;
    description: string;
    type: string;
    count: number;
    userProfileId: string;
    accountId: string;
  };
  walletsData: WalletData[];
  loading?: boolean;
}

export interface ProductTypes {
  payload: {
    availableProducts: AvaliableProductTypes[];
    activeProducts: ActiveProductTypes[];
  };
}
export type TyType =
  | 'BANNER'
  | 'BANNER_WITH_BTN'
  | 'NOTIFICATION'
  | 'DEFAULT'
  | 'DEFAULT_BG'
  | 'POST_BILL'
  | 'PRE_BILL'
  | 'PAGE'
  | 'LOAN'
  | 'BBPS_DEFAULT'
  | 'GOLD_LOAN'
  | 'LAP_LOAN'
  | 'LOAN_DASHBOARD'
  | 'FAQ'
  | 'AVAILABLE_PRODUCTS'
  | 'ACTIVE_PRODUCTS'
  | 'PENDING_PROFILES'
  | 'CIBIL'
  | 'ANCHOR'
  | 'CIBIL_SUMMARY'
  | 'VOUCHER'
  | 'GRID'
  | 'GRID_BASIC'
  | 'GRID_PREMIUM'
  | 'GRID_CARD';

export type SubType =
  | 'BROADBAND'
  | 'CABLE'
  | 'CREDIT_CARD'
  | 'DATACARD_PREPAID'
  | 'DIGITAL_VOUCHER'
  | 'DONATION'
  | 'DTH'
  | 'ELECTRICITY'
  | 'EMI'
  | 'FAS_TAG'
  | 'FEE_PAYMENT'
  | 'GAS'
  | 'INSURANCE'
  | 'LANDLINE'
  | 'LOAN_REPAYMENT'
  | 'LPG'
  | 'MUNICIPALITY'
  | 'POSTPAID'
  | 'PREPAID'
  | 'WATER_SUPPLIER'
  | 'OFFERS_PAGE'
  | 'MOBILE'
  | null;

export type CtaActionType =
  | 'HOME'
  | 'CREDIT_SCORE'
  | 'ACCOUNTS'
  | 'OPERATORS'
  | 'BILL_FETCH'
  | 'OFFERS_PAGE'
  | 'LOAN_DASHBOARD'
  | 'OFFER_DASHBOARD'
  | `PAGE-${number}`
  | 'GOLD_LOAN'
  | undefined;

export type CtaType = {
  t?: string;
  action?: CtaActionType;
  acTy?: 'DEEPLINK' | 'URL' | 'PAGE_REF' | 'PAGE_API' | 'ID';
};

export type NotificationDetails = {
  title: string;
  subTitle: string;
  icon: string;
  type: 'LOAN_APPLICATION';
  profileId: string;
};

export interface PanApiRes {
  payload: {
    valid: boolean;
    nameMatched: boolean;
    dobMatched: boolean;
  };
  errorCode: number;
  errorMessage: string;
}
export interface BottomSheetData {
  acctType: string;
  creditGrantor: string;
  accountStatus: string;
  paymentStartDt: string;
  closedDt: string;
  disbursedAmt: number;
  currentBal: number;
  paymentHistory: [];
}
export interface CreditCardData {
  heading?: string;
  subHeading?: string;
  status?: string;
  stats?: {
    id: number | string;
    label: string;
    value: string | number;
  }[];
}
export interface CreditCardProps {
  data: CreditCardData;
  statusStyle?: string;
}

export type ChartData = {
  month: string;
  value: string;
}[];
export interface PaymentHistoryProps {
  chartData?: ChartData;
}
export type RequestTable = {
  voucherId: string;
  voucherCode: string;
  voucherName: string;
  voucherType: string;
  voucherAmount: number;
  voucherStatus: string;
};

export interface VoucherProps {
  layout: LayoutDataInterface;
  heading: string;
  redirection?: URL;
}

export interface QuantityProps {
  selectedAmount: number;
  setSelectedAmount: React.Dispatch<React.SetStateAction<number>>;
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  setPurchasedAmount: React.Dispatch<React.SetStateAction<number>>;
  data: {
    multiCoupon: {
      price: number;
    }[];
    maxRedemption: number;
  };
}

export type VoucherItem = {
  id: string;
  name: string;
  logo?: string;
  discount?: string;
};

export type VoucherItemProps = {
  data: {
    payload: VoucherItem[];
  };
  searchTerm: string;
  selectedCategory: string;
};

export interface Category {
  id: string;
  name: string;
}

export interface SearchBar {
  data: {
    payload: Category[];
  };
  searchTerm: string;
  selectedCategory: string;
  setSearchTerm: (term: string) => void;
  setSelectedCategory: (categoryId: string) => void;
}

export interface MultiCoupon {
  price: number;
  couponId: string;
}

export type CouponSelection = {
  id: string;
  code: string;
  description: string;
  discountToCustomer?: number;
};

export interface CouponProps {
  offersList: CouponSelection[];
  selectedCoupon: CouponSelection | null;
  setSelectedCoupon: React.Dispatch<
    React.SetStateAction<CouponSelection | null>
  >;
  appliedCoupon: CouponSelection | null;
  setAppliedCoupon: React.Dispatch<
    React.SetStateAction<CouponSelection | null>
  >;
  pageData: any;
}

export interface TermProps {
  heading: string;
  data: {
    points?: string[];
    [key: string]: any;
  };
}
export interface CardData {
  brandLogo?: string;
  validity?: string;
}

export interface CardProps {
  cardName: any;
  purchasedAmount: number;
  data: CardData;
  selectedAmount: number;
  quantity: number;
}
export interface StatusProp {
  price: number;
  quantity: number;
  status: string;
  totalPrice: number;
}
export interface PaymentProp {
  data: any;
  purchasedAmount: number;
  heading: string;
  selectedAmount: number;
  discount: number;
  totalPayable: number;
  discountAmount: number;
  quantity: number;
  totalAmount: number;
}

export interface VoucherPayload {
  multiCoupon: MultiCoupon[];
  expirationDate: number;
  maxRedemption: number;
  brandId: string;
  productCode: string;
  brandLogo: string;
  redeem?: any;
  termCondition?: any;
  id?: string;
}
export interface VoucherCardProps {
  data: {
    payload: VoucherPayload;
  };
  categoryData: {
    payload: any[];
  };
}
export interface CategoryItem {
  discountToCustomer: number;
  code: string;
}

export interface EasebuzzCheckoutOptions {
  access_key: string;
  onResponse: (response: EasebuzzResponse) => void | Promise<void>;
  theme?: string;
}

export interface EasebuzzResponse {
  status?: 'success' | 'failure' | string;
  txnid?: string;
  [key: string]: any; // Allow other properties if needed
}

export interface EasebuzzCheckoutInstance {
  initiatePayment: (options: EasebuzzCheckoutOptions) => void;
}

export interface BuyCouponPayload {
  id: string;
  couponId: string;
}

export interface BuyCouponResponse {
  payload?: BuyCouponPayload;
}

export interface PgPayload {
  transactionRefId?: string;
  myCouponId?: string;
  key: string;
  pgSessionId: string;
  [key: string]: any;
}

export interface PgResponse {
  payload?: PgPayload;
}
