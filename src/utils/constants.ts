import ExpiredVocuherSvg from '@/public/expired-voucher.svg';
import PaymentPendingSvg from '@/public/payment-pending-tick.svg';
import PaymentRefundedSvg from '@/public/payment-refunded-tick.svg';
import PaymentRejectedSvg from '@/public/payment-rejected-tick.svg';
import PaymentSuccessSvg from '@/public/payment-success-tick.svg';
import PrivacySvg from '@/public/privacy.svg';
import RbiSvg from '@/public/RBI.svg';
import RedeemedVoucher from '@/public/redeemed-voucher.svg';
import SecureSvg from '@/public/secure2.svg';
import TotalVouchersSvg from '@/public/total-vouchers.svg';
import RedeemerVoucherSvg from '@/public/vocher-redeemers.svg';

import { GET_CART_CONSTRAINTS_ATTRIBUTES, PROMOCODE } from './APIConstant';

export const CookieNames = [
  'pageId',
  'prevPgId',
  'userId',
  'token',
  'mobile',
  'accountId',
  'refreshToken',
  'version',
  'programId',
  'productType',
  'source',
  'profileId',
  'sourceBy',
  'sourceType',
  'profileId',
  'source',
  'orgId',
];

export const totalLimitleft = 'Total limit left';

export const ImageConstants = [
  { label: 'REFUND', value: PaymentRefundedSvg },
  { label: 'PENDING', value: PaymentPendingSvg },
  { label: 'REJECTED', value: PaymentRejectedSvg },
  { label: 'INITIATED', value: PaymentSuccessSvg },
  { label: 'SUCCESS', value: PaymentSuccessSvg },
  { label: 'REFUND', value: PaymentRefundedSvg },
  { label: 'FAILED', value: PaymentRejectedSvg },
];

export const GST_ERROR_MSG = 'Enter Valid GST number';

export const LoginScreenText = {
  title: 'Welcome to',
  subTitle: 'Enter your mobile number',
  subTitle2: `We’ll send an OTP to verify this number.`,
  byContinuing: 'By continuing, you agree with our',
  privacy: ' Privacy Policy.',
  termsAndCond: ' Terms and Conditions ',
  otp: 'Get OTP',
  continue: 'Continue with Email',
  loginForm: [
    {
      label: 'Mobile Number',
      type: 'number',
      inputType: 'login',
      id: 'phoneNumber',
      max: 10,
      placeholder: 'Mobile number',
      form: {
        required: 'Phone number is required',
        maxLength: 10,
        minLength: 10,
      },
      span: 'one',
    },
  ],
  secureConstants: [
    { logo: SecureSvg, title: 'AES 256-BIT', subTitle: 'SSL Secured' },
    {
      logo: PrivacySvg,
      title: '100% Data Privacy',
      subTitle: 'With leading protocols',
    },
    { logo: RbiSvg, title: `RBI Registered NBFC’s`, subTitle: 'RBI Licensed' },
  ],
};

export const OtpScreenText = {
  title: 'Enter the OTP sent to',
  subTitle: '',
  didNot: `Didn't receive the OTP? Retry in `,
  secondsVia: ' seconds via:',
  sms: 'SMS',
  whatsApp: 'WhatsApp',
  headerText: 'OTP Verification',
  loginForm: [
    {
      label: 'Otp Number',
      type: 'number',
      inputType: 'number',
      id: 'phoneNumber',
      max: 4,
      placeholder: '-',
      form: {
        required: 'Phone number is required',
        minLength: {
          value: 10,
          message: 'Phone number must have 10 characters',
        },
        maxLength: {
          value: 10,
          message: 'Phone number must have 10 characters',
        },
      },
    },
  ],
};

export const DocumentReqScreenText = {
  title: 'Below are the documents required for the loan application:',
  subTitle: '',
  headerText: 'Documents Required',
};

export const GstDetailsScreenText = {
  title: 'Provide your GST number',
  subTitle: 'We ask this to verify business tax registration status.',
  headerText: 'Gst Details',
  btnText: 'Proceed',
};

export const NameScreenText = {
  title: 'Let’s start with your name',
  subTitle: 'Enter your name as per your PAN card',
  headerText: 'What’s your name?',
};

export const PanDetailsScreenText = {
  title: 'Provide your PAN number',
  subTitle: 'We ask this to authenticate key individuals involved.',
  headerText: 'PAN Details',
  btnText: 'Proceed',
};

export const ConfirmKycScreenText = {
  title: 'Confirm your details',
  subTitle:
    'We request this to confirm and verify your details for a smooth and hassle-free process.',
  headerText: 'Confirm KYC ',
};

export const CongratsUserScreenText = {
  title: 'Congratulations, User!',
  subTitle: 'Your documents have been successfully submitted.',
  headerText: 'Congratulations, User!',
  btnText: 'Proceed',
};

export const dummyCardDetails = [
  {
    title: ' GST Details',
    subHeading1: 'GST Number',
    subText1: '27AAECS1234F1Z5',
    subHeading2: 'Name as per PAN',
    subText2: 'Kredmint',
  },
  {
    title: ' Pan Details',
    subHeading1: 'Your PAN Number',
    subText1: '27AAECS1234F1Z5',
    subHeading2: 'Name as per PAN',
    subText2: 'Kredmint',
  },
];

export const confirmDirectorDetails = [
  {
    title: 'Director No.1',
    subHeading1: 'GST Number',
    subText1: '27AAECS1234F1Z5',
    subHeading2: 'Name as per PAN',
    subText2: 'Kredmint',
    subHeading3: 'Address',
    subText3: '12B, Regal Tower Connaught Place, New Delhi 110001',
  },
];

export const GstDetailsForm = [
  {
    label: 'GST Number',
    type: 'text',
    inputType: 'text',
    id: 'gstNumber',
    placeholder: 'GST number',
    form: {
      required: 'GST number is required',
      minLength: { value: 15, message: 'GST number must have 15 characters' },
      maxLength: { value: 15, message: 'GST number must have 15 characters' },
    },
    span: 'one',
  },
  {
    label: 'I don’t have a GST number',
    type: 'checkbox',
    inputType: 'checkbox',
    id: 'gstCheckbox',
    placeholder: 'GST number',
    form: {
      required: false,
    },
    span: 'one',
  },
];

export const NameDetailsForm = [
  {
    label: 'Full Name',
    type: 'text',
    inputType: 'text',
    id: 'fullName',
    placeholder: 'Enter full name',
    form: {
      required: 'Full number is required',
    },
    span: 'one',
  },
];

export const AddressConstants = [
  {
    label: 'Address line 1',
    type: 'text',
    inputType: 'text',
    id: 'addressLine1',
    placeholder: 'Address line 1',
    form: {
      required: 'Address line 1 is required',
    },
    span: 'two',
  },
  {
    label: 'AddresslLine 2',
    type: 'text',
    inputType: 'text',
    id: 'addressLine2',
    placeholder: 'Address line 2',
    form: {
      required: false,
    },
    span: 'two',
  },
  {
    label: 'Address line 3',
    type: 'text',
    inputType: 'text',
    id: 'addressLine3',
    placeholder: 'Address line 3',
    form: {
      required: false,
    },
    span: 'two',
  },
  {
    label: 'Pincode',
    type: 'number',
    inputType: 'text',
    id: 'pincode',
    placeholder: 'Pincode',
    form: {
      required: 'Pincode is required',
      minLength: { value: 6, message: 'Pincode must be 6 digits' },
      maxLength: { value: 6, message: 'Pincode must be 6 digits' },
    },
    span: 'two',
  },
  {
    label: 'City',
    type: 'text',
    inputType: 'text',
    id: 'city',
    placeholder: 'City',
    form: {
      required: 'city is required',
    },
    span: 'two',
  },
  {
    label: 'State',
    type: 'text',
    inputType: 'text',
    id: 'state',
    placeholder: 'State',
    form: {
      required: 'state is required',
    },
    span: 'two',
  },
];

export const PanDetailsForm = [
  {
    label: 'PAN number',
    type: 'text',
    inputType: 'text',
    id: 'panNumber',
    placeholder: '10 digit PAN number',
    span: 'one',
    form: {
      required: 'PAN number is required',
      minLength: { value: 10, message: 'PAN number must have 10 characters' },
      maxLength: { value: 10, message: 'PAN number must have 10 characters' },
    },
  },
  {
    label: `I confirm that the PAN belongs to me and authorize K₹EDMINT's lending partners to access CKYCR records, conduct credit checks, and share the report.`,
    type: 'checkbox',
    inputType: 'checkbox',
    span: 'one',
    id: 'checkbox1',
  },
  {
    label:
      ' By continuing, I agree to CIBIL Terms and Conditions and authorise Kredmint Technologies to run CIBIL check for my profile.',
    type: 'checkbox',
    inputType: 'checkbox',
    span: 'one',
    id: 'checkbox2',
  },
];

export const EmailPageForm = [
  {
    label: 'Email',
    type: 'email',
    inputType: 'text',
    id: 'email',
    placeholder: 'Email',
    form: {
      required: 'Email is required',
    },
    span: 'one',
  },
  {
    label: 'Password',
    type: 'password',
    inputType: 'text',
    id: 'password',
    placeholder: 'Password',
    form: {
      required: 'Password is required',
    },
    span: 'one',
  },
];

export const KredmintBenefits = [
  {
    heading: 'Quick approvals for businesses',
    text: 'Efficient approval process to support your business growth.',
  },
  {
    heading: 'Flexible repayment options',
    text: 'Flexible terms designed to keep your business moving.',
  },
  {
    heading: 'Interest rate as low as 1.5% to 2.5%',
    text: 'Benefit from interest rates as low as 1.5% for your growth.',
  },
];

export const BusinessDetailsScreenText = {
  title: 'Provide business details',
  subTitle: 'We ask this to assess business profile and operations.',
  headerText: 'Business Details',
  btnText: 'Proceed',
};

export const PanDetailScreenText = {
  title: 'Provide your business PAN number',
  subTitle: 'We ask this to authenticate key individuals involved.',
  headerText: 'Pan Details',
  btnText: 'Proceed',
};

export const DirectorDetailsScreenText = {
  title: 'Provide director details',
  subTitle: 'We ask this to authenticate key individuals involved.',
  headerText: 'Director Details',
  btnText: 'Save',
  btnType: 'primary',
};

export const BankDetailsScreenText = {
  title: 'Provide bank statements',
  subTitle:
    'We use this to verify financial information and support your application process.',
  headerText: 'Bank Details',
  btnText: 'Confirm & Proceed',
  securityText: 'Your credentials are 100% safe and secure.',
};

export const OnBoardingDetailsScreenText = {
  title: 'Onboarding Details',
  subTitle:
    'We use this to verify financial information and support your application process.',
  headerText: '',
  btnText: 'Confirm & Proceed',
  securityText: 'Your credentials are 100% safe and secure.',
};

export const GstInfoScreenText = {
  title: 'Provide GST statement',
  subTitle:
    'We ask this to verify financial information for your application process.',
  headerText: 'GST Details',
  btnText: 'Confirm & Proceed',
  securityText:
    'We will send a secure link to the email address registered with GST number',
};

export const ItrDetailsScreenText = {
  title: 'Provide ITR statement',
  subTitle:
    'We ask this to verify financial information and support your application process.',
  headerText: 'ITR Details',
  btnText: 'Confirm & Proceed',
  securityText: 'We will auto fetch the ITR details in pan & password.',
};

export const StepperData = [
  {
    pageName: 'Home',
    route: '/',
    headings: BusinessDetailsScreenText,
  },
  {
    pageName: 'Offers',
    route: '/our-voucher',
    headings: DirectorDetailsScreenText,
  },
  {
    pageName: 'History',
    route: '/history',
    headings: BankDetailsScreenText,
  },
  {
    pageName: 'Loans',
    route: '/loans',
    headings: ItrDetailsScreenText,
  },
  {
    pageName: 'Cibil',
    route: '/cibil',
    headings: ItrDetailsScreenText,
  },
  {
    pageName: 'Cibil',
    route: '/credit-score',
    headings: ItrDetailsScreenText,
  },
];

export const SeecureText = `Your data is 100% safe and secure.`;

export const BusinessDetailsConstants = [
  {
    label: 'Business address',
    inputType: 'heading',
    span: 'two',
  },
  {
    label: 'Capital Needed',
    inputType: 'heading',
    span: 'two',
  },
  {
    label: 'Address Line 1',
    type: 'text',
    inputType: 'text',
    id: 'addressLine1',
    placeholder: 'Address Line 1',
    form: {
      required: 'Address line 1 is required',
    },
    span: 'two',
  },
  {
    label: 'Address Line 2',
    type: 'text',
    inputType: 'text',
    id: 'addressLine2',
    placeholder: 'Address Line 2',
    form: {
      required: false,
    },
    span: 'two',
  },
  {
    label: 'Address Line 3',
    type: 'text',
    inputType: 'text',
    id: 'addressLine3',
    placeholder: 'Address Line 3',
    form: {
      required: false,
    },
    span: 'two',
  },
  {
    label: 'Pincode',
    type: 'number',
    inputType: 'text',
    id: 'pincode',
    placeholder: 'Pincode',
    form: {
      required: 'pincode is required',
    },
    span: 'two',
  },
];

export const DirectorDetailsConstants = [
  {
    label: 'Name as per PAN',
    type: 'text',
    inputType: 'text',
    id: 'name',
    placeholder: 'Name as per PAN',
    form: {
      required: 'Name is required',
    },
    span: 'two',
  },
  {
    label: 'PAN',
    type: 'text',
    inputType: 'text',
    id: 'pan',
    placeholder: 'PAN',
    max: 10,
    form: {
      required: 'PAN number is required',
      minLength: { value: 10, message: 'PAN number must have 10 characters' },
      maxLength: { value: 10, message: 'PAN number must have 10 characters' },
    },
    span: 'two',
  },
  {
    label: 'DOB as per PAN',
    type: 'date',
    inputType: 'date',
    id: 'dob',
    placeholder: 'DOB as per PAN',
    form: {
      required: 'DOB is required',
    },
    span: 'two',
  },
  {
    label: 'Mobile',
    type: 'number',
    inputType: 'number',
    id: 'mobile',
    max: 10,
    placeholder: 'Mobile',
    form: {
      required: 'Mobile is required',
    },
    span: 'two',
  },
  {
    label: 'Email',
    type: 'email',
    inputType: 'email',
    id: 'email',
    placeholder: 'Email',
    form: {
      required: 'Email is required',
    },
    span: 'two',
  },
  {
    label: 'Aadhar number',
    type: 'number',
    inputType: 'number',
    id: 'aadharNumber',
    max: 12,
    placeholder: 'Aadhar number',
    span: 'two',
    form: {
      required: 'Aadhar number is required',
      minLength: {
        value: 12,
        message: 'Aadhar number must have 12 characters',
      },
      maxLength: {
        value: 12,
        message: 'Aadhar number must have 12 characters',
      },
    },
  },
  {
    label: 'Gender',
    type: 'select',
    inputType: 'select',
    id: 'gender',
    placeholder: 'Gender',
    form: { required: `Gender is required` },
    span: 'two',
    options: [
      { name: 'Male', value: 'MALE' },
      { name: 'Female', value: 'FEMALE' },
      { name: 'Other', value: 'OTHER' },
    ],
  },
  {
    inputType: 'heading',
    label: 'Current address',
    span: 'one',
  },
  ...AddressConstants,
  {
    inputType: 'heading',
    label: 'Permanent address',
    span: 'one',
  },
  {
    inputType: 'checkbox',
    label: 'Same as current address',
    span: 'one',
    id: 'checkbox',
  },
  {
    label: 'Address line 1',
    type: 'text',
    inputType: 'text',
    id: 'paddressLine1',
    placeholder: 'Address line 1',
    form: {
      required: 'Address line 1 is required',
    },
    span: 'two',
  },
  {
    label: 'Address line 2',
    type: 'text',
    inputType: 'text',
    id: 'paddressLine2',
    placeholder: 'Address line 2',
    form: {
      required: false,
    },
    span: 'two',
  },
  {
    label: 'Address line 3',
    type: 'text',
    inputType: 'text',
    id: 'paddressLine3',
    placeholder: 'Address line 3',
    form: {
      required: false,
    },
    span: 'two',
  },
  {
    label: 'Pincode',
    type: 'number',
    inputType: 'text',
    id: 'pPincode',
    placeholder: 'Pincode',
    form: {
      required: 'pincode is required',
    },
    span: 'two',
  },
  {
    label: 'City',
    type: 'text',
    inputType: 'text',
    id: 'pcity',
    placeholder: 'City',
    form: {
      required: 'city is required',
    },
    span: 'two',
  },
  {
    label: 'State',
    type: 'text',
    inputType: 'text',
    id: 'pstate',
    placeholder: 'State',
    form: {
      required: 'state is required',
    },
    span: 'two',
  },
  {
    label: 'Your residence is - ',
    type: 'password',
    inputType: 'radio',
    id: 'residence',
    form: {
      required: 'Residence type is required',
    },
    span: 'one',
  },
];
export const ItrDetailsConstants = [
  {
    label: 'Username',
    type: 'text',
    inputType: 'text',
    id: 'userName',
    placeholder: 'PAN Number',
    // form: {
    //   required: 'User Name',
    //   minLength: { value: 10, message: 'PAN number must have 10 characters' },
    //   maxLength: { value: 10, message: 'PAN number must have 10 characters' },
    // },
    span: 'one',
  },
  {
    label: 'Password',
    type: 'text',
    inputType: 'password',
    id: 'itrPass',
    span: 'one',
    placeholder: 'Password',
    // form: {
    //   required: 'PAN number is required',
    //   minLength: { value: 10, message: 'PAN number must have 10 characters' },
    //   maxLength: { value: 10, message: 'PAN number must have 10 characters' },
    // },
  },
];
export const GstInfoConstants = [
  {
    label: '',
    type: 'email',
    inputType: 'email',
    id: 'email',
    placeholder: 'Email',
    // form: {
    //   required: 'User Name',
    //   minLength: { value: 10, message: 'PAN number must have 10 characters' },
    //   maxLength: { value: 10, message: 'PAN number must have 10 characters' },
    // },
    span: 'one',
  },
];

export const OnBoardingCardBtnClass = 'absolute right-8 !w-64 bottom-[8%]';

export const SpanValues = [
  { key: 'one', value: 'col-span-6' },
  { key: 'two', value: 'col-span-3' },
  { key: 'three', value: 'col-span-2' },
];

export const BankStatements = [
  {
    label: 'Upload files(s)',
    type: 'file',
    inputType: 'file',
    id: 'bankFile',
    placeholder: 'Upload files(s)',
    docType: 'Bank_Statement',
    form: {
      required: false,
    },
    span: 'two',
    files: [],
    docCount: 100,
    style: '!z-[799]',
    passwordOption: false,
  },
];

export const BankAccountConstants = [
  {
    label: 'Account Number',
    type: 'number',
    id: 'accountNumber',
    span: 'two',
    placeholder: 'Enter your account number',
    form: {
      required: 'Account number is required',
      maxLength: {
        value: 20,
        message: 'Maximum length cannot be more than 20',
      },
    },
  },
  {
    label: 'IFSC code',
    type: 'text',
    id: 'ifsc',
    span: 'two',
    placeholder: 'Enter your IFSC code',
    form: {
      required: 'IFSC code is required',
      maxLength: {
        value: 11,
        message: 'Maximum length cannot be more than 11',
      },
    },
  },
  {
    label: 'Bank Name',
    type: 'text',
    id: 'bankName',
    span: 'two',
    placeholder: 'Enter your bank name',
    form: {
      required: 'Bank name is required',
      maxLength: {
        value: 50,
        message: 'Maximum length cannot be more than 50',
      },
    },
  },
  {
    label: 'Customer Name',
    type: 'text',
    span: 'two',
    id: 'accountHolderName',
    placeholder: 'Enter your name',
    form: {
      required: 'Name is required',
    },
  },
  {
    heading: 'Verify bank details',
    type: 'verify',
    inputType: 'verify',
    id: 'verify',
  },
];

export const ReviewScreenText = {
  heading: `What's Next:`,
  textList1:
    'Our team is now reviewing your application to ensure everything is correct.',
  textList2: 'Your application will be processed within 12 hours.',
  textList3:
    'You can check the status of your application anytime by logging into your account.',
  btnName: 'Proceed to dashboard',
  btnType: 'primary',
};

export const KycConstantTest = {
  PAN: {
    accepted: 'JPG or PNG (Max 2MB)',
    docTypeFront: 'KYC_PAN_FRONT',
    docTypeBack: 'KYC_PAN_BACK',
    placeHolderFront: 'Front side of PAN',
    placeHolderBack: 'Back side of PAN',
  },
  AADHAR: {
    accepted: 'JPG or PNG (Max 2MB)',
    docTypeFront: 'KYC_AADHAR_FRONT',
    docTypeBack: 'KYC_AADHAR_BACK',
    placeHolderFront: 'Front side of AADHAR',
    placeHolderBack: 'Back side of AADHAR',
  },
  Required_doc: [
    'KYC_PAN_FRONT',
    'KYC_PAN_BACK',
    'KYC_AADHAR_FRONT',
    'KYC_AADHAR_BACK',
    'KYC_SELFIE',
  ],
};

export const HomePageSectionNames = {
  ActiveProduct: {
    title: 'Active products',
    subTitle: 'Get to know all your account summary',
  },
  AvaliableProduct: {
    title: 'Available products',
    subTitle: 'Get to know our all product',
  },
  Faq: {
    title: 'All your questions answered',
    subTitle: 'Get to know all your queries',
    data: [
      {
        ques: 'How can I avail a business loan from you?',
        answer:
          'You can select and apply for a suitable loan for your business needs through our website or you can submit your contact details with requirement and our team will contact you.',
      },
      {
        ques: 'Where can I use this loan?',
        answer:
          'We offer business loan to help expand your business in multiple ways. The proceeds of these loan should only be used for business purposes like Inventory purchase, hire new staff, machinery or equipment purchase, renovation, marketing Etc.',
      },
      {
        ques: 'What documents are needed to apply?',
        answer:
          'You need to submit/upload your few documents:KYC – PAN, Aadhar, Address proof, MOA/Partnership deedBusiness – Bank statement for last 6-9 months, ITR for 2 years, GST Return for 1 Year',
      },
      {
        ques: 'Do I need to arrange a collateral for this loan?',
        answer:
          'No, we do not ask you to arrange any separate collateral for this loan. However, the underlying assets like stock, debtors, new equipment will be under hypothecation till the loan is repaid in full.',
      },
      {
        ques: 'What is the interest rate and processing fee?',
        answer:
          'Interest is charged in range of 15% to 20% depending on type of loan taken. Interest is charged only for the number of days loan is used by you. One time processing fee is charged @2% at the time of sanction on loan.',
      },
      {
        ques: 'What are the modes of payment of loan?',
        answer:
          'We disburse all type of loan through normal banking channels. You can nominate a bank account of either your own business or supplier to whom you need to make payment and the loan amount is disbursed to respective bank account.',
      },
      {
        ques: 'What are the modes of repayment of loan?',
        answer:
          'You can repay your loan amount or EMI through multiple modes of payments like Bank accounts, NACH mandate, Cheques, UPI, Paytm app, Phonepe app etc.',
      },
      {
        ques: 'Can repayment be done at any time?',
        answer:
          'Yes, You can make repayment of your limits anytime to save on interest cost. In case of loan with EMIs, you can pay additional amount anytime to save on interest cost.',
      },
    ],
  },
  CustomerReview: {
    title: 'What do our customers say',
    subTitle: 'Get to know all your account summary',
  },
};

export const goldLoanFormObject = [
  {
    label: 'Loan Amount',
    type: 'text',
    id: 'reqAmount',
    placeholder: 'Enter loan amount',
    form: {
      required: 'Loan amount is required',
    },
    span: 'col-span-1',
  },
  {
    label: 'Gold Weight (Grams)',
    type: 'number',
    id: 'goldWeight',
    required: true,
    placeholder: 'Enter gold weight',
    form: {
      required: 'Gold weight is required',
    },
  },
  {
    label: 'How would you deposit your gold?',
    type: 'radio',
    id: 'depositMethod',
    selectProps: [
      { label: 'Home Pick up', value: 'HomePickUp' },
      { label: 'Branch Visit', value: 'BranchVisit' },
    ],
    form: {
      required: 'Deposit type is required',
    },
  },
  {
    label: 'Do you have any existing loan against your gold?',
    type: 'radio',
    id: 'existingLoan',
    required: true,
    selectProps: [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ],
    form: {
      required: 'Info. is required',
    },
  },
  {
    label: 'Name as per PAN',
    type: 'text',
    id: 'name',
    placeholder: 'Enter your name',
    form: {
      required: 'Name is required',
    },
  },
  {
    label: 'PAN Number',
    type: 'text',
    id: 'panNumber',
    required: true,
    placeholder: 'Enter your PAN Number',
    form: {
      required: 'PAN number is required',
    },
  },
  {
    label: 'Gender',
    type: 'select',
    id: 'gender',
    required: true,
    placeholder: 'Please select your gender',
    selectProps: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' },
      { label: 'Other', value: 'other' },
    ],
    form: {
      required: 'Gender is required',
    },
  },
  {
    label: 'Date of Birth',
    type: 'date',
    id: 'dob',
    placeholder: 'Enter your DOB',
    minAge: 18,
    form: {
      required: 'DOB is required',
    },
  },
  {
    label: 'Current Pincode',
    type: 'number',
    id: 'pincode',
    placeholder: 'Enter your pincode',
    form: {
      required: 'Pincode is required',
    },
  },
];

export const microLapFormObject = [
  {
    label: 'Name as per PAN',
    type: 'text',
    id: 'name',
    placeholder: 'Enter your name',
    form: {
      required: 'Name is required',
    },
  },
  {
    label: 'PAN Number',
    type: 'text',
    id: 'panNumber',
    required: true,
    placeholder: 'Enter your PAN Number',
    form: {
      required: 'PAN number is required',
    },
  },
  {
    label: 'Gender',
    type: 'radio',
    id: 'gender',
    selectProps: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' },
      { label: 'Other', value: 'other' },
    ],
    form: {
      required: 'Please select your gender',
    },
  },
  {
    label: 'Date of Birth',
    type: 'date',
    id: 'dob',
    minAge: 18,
    placeholder: 'Enter your DOB',
    form: {
      required: 'DOB is required',
    },
  },
  { label: 'Current Address :', type: 'heading' },
  {
    label: 'Address',
    type: 'text',
    id: 'currentAddress',
    placeholder: 'Enter address',
    form: {
      required: 'Address is required',
    },
  },
  {
    label: 'Pincode',
    type: 'number',
    id: 'currentPincode',
    placeholder: 'Enter pincode',
    form: {
      required: 'Pincode is required',
      minLength: {
        value: 6,
        message: 'Pincode length should be 6 digits',
      },
      maxLength: {
        value: 6,
        message: 'Pincode length should be 6 digits',
      },
    },
  },
  {
    label: 'City',
    type: 'text',
    disabled: true,
    id: 'currentCity',
    placeholder: 'Enter city',
  },
  {
    label: 'State',
    type: 'text',
    disabled: true,
    id: 'currentState',
    placeholder: 'Enter state',
  },
  {
    label: 'Permanent address is same as current address',
    type: 'checkbox',
    id: 'isSame',
  },
  { label: 'Permanent Address :', type: 'heading' },
  {
    label: 'Address',
    type: 'text',
    id: 'permanentAddress',
    placeholder: 'Enter address',
    form: {
      required: 'Address is required',
    },
  },
  {
    label: 'Pincode',
    type: 'number',
    id: 'permanentPincode',
    placeholder: 'Enter pincode',
    form: {
      required: 'Pincode is required',
      minLength: {
        value: 6,
        message: 'Pincode length should be 6 digits',
      },
      maxLength: {
        value: 6,
        message: 'Pincode length should be 6 digits',
      },
    },
  },
  {
    label: 'City',
    type: 'text',
    disabled: true,
    id: 'permanentCity',
    placeholder: 'Enter city',
  },
  {
    label: 'State',
    type: 'text',
    id: 'permanentState',
    disabled: true,
    placeholder: 'Enter state',
  },
  {
    label: 'Employment Type',
    type: 'radio',
    id: 'employmentType',
    selectProps: [
      { label: 'Self-Employed', value: 'self-employed' },
      { label: 'Salaried', value: 'salaried' },
    ],
    form: {
      required: 'Employment is required',
    },
  },
  {
    label: 'Business Name & Type',
    type: 'text',
    id: 'companyName',
    placeholder: 'Enter your Business Name',
    form: {
      required: 'Business name is required',
    },
  },
  {
    label: 'Annual Income',
    type: 'number',
    id: 'annualIncome',
    placeholder: 'Enter your Annual Income',
    form: {
      required: 'Enter your annual income',
    },
  },
  {
    label: 'Property Type',
    type: 'radio',
    id: 'propertyType',
    selectProps: [
      { label: 'Residential', value: 'Residential' },
      { label: 'Commercial', value: 'Commercial' },
      { label: 'Industrial', value: 'Industrial' },
    ],
    form: {
      required: 'Property type is required',
    },
  },
  {
    label: 'Property Address',
    type: 'text',
    id: 'propertyAddress',
    placeholder: 'Enter your Annual Income',
    form: {
      required: 'Property address is required',
    },
  },

  {
    label: 'Ownership Type',
    type: 'radio',
    id: 'ownershipType',
    selectProps: [
      { label: 'Single', value: 'Single' },
      { label: 'Joint', value: 'Joint' },
    ],
    form: {
      required: 'Ownership type is required',
    },
  },
  {
    label: 'Property Value(Approximate)',
    type: 'number',
    id: 'propertyValue',
    placeholder: 'Enter your Property Value',
    form: {
      required: 'Property Value is required',
    },
  },
  {
    label: 'Loan Amount Required',
    type: 'number',
    id: 'reqAmount',
    placeholder: 'Enter your required amount',
    form: {
      required: 'Loan Amount is required',
    },
  },
];

export const routes = [
  { pageType: 'PersonalDetails', path: '/company-details' },
  { pageType: 'PromoterDetails', path: '/promoter-details' },
  { pageType: 'BankStatement', path: '/bank-details' },
  { pageType: 'Upload', path: '/bank-details' },
  { pageType: 'ITRStatement', path: '/bank-details' },
  { pageType: 'BankITRStatement', path: '/bank-details' },
  { pageType: 'GstUploadScreen', path: '/upload-docs' },
  { pageType: 'InReviewScreen', path: '/' },
  { pageType: 'Home', path: '/' },
  { pageType: 'LoanDetailScreen', path: '/loan-summary' },
  { pageType: 'BankDetailScreen', path: '/bankAccountDetails' },
  { pageType: 'Invoices', path: '/invoice-list' },
  { pageType: 'Repayments', path: '/repayment' },
  { pageType: 'ProcessingFeesScreen', path: '/processingfee' },
  { pageType: 'Confirm', path: '/payment-confirm' },
  { pageType: 'LedgerScreen', path: '/' },
  { pageType: 'OfferScreen', path: '/offer-screen' },
  { pageType: 'KycDetailsScreen', path: '/identityProof' },
  { pageType: 'DigioKycWorkflow', path: '/user-kyc' },
  { pageType: 'OfferLoadingPage', path: '/waiting-screen' },
  {
    pageType: 'Privacy Policy',
    path: 'https://kredmint.com/privacy-policy/',
  },
  {
    pageType: 'Terms & Conditions',
    path: 'https://kredmint.com/terms-condition/',
  },
  { pageType: 'My Coupons', path: '/my-coupons' },
  { pageType: 'Documents', path: '/documents' },
  { pageType: 'Help & Support', path: '/history-queries' },
];

export const IntroductionScreenConstant = {
  heading: 'Invoice discounting',
  desc: `Innovative solution to help business unlock cash flow from their outstanding invoices.`,
  label: `Why choose Kredmint’s Invoice Discounting?`,
  ques: [
    'Pay only what’s stated - no surprises.',
    `No paperwork needed - apply digitally.`,
    `Fast processing with 95% approval rate.`,
    `Fast processing with 95% approval rate.`,
  ],
  BasicRequirements: {
    title: 'Basic requirements for approval',
    subTitle: 'Get to know all your account summary',
    cards: [
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
    ],
  },
  HowWorks: {
    title: 'How does it work?',
    subTitle: 'Get to know all your account summary',
    cards: [
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
      { heading: '6 months bank statement', desc: 'Subtext', img: '' },
    ],
  },
};
export const loanMsgBanner = [
  {
    heading: 'Faster access to working capital',
    msg: 'Enjoy clear and transparent pricing with no hidden charges, so you always know what to expect.',
  },
  {
    heading: 'Zero collateral required',
    msg: 'Easily access the credit you need—no collateral, no hassle, just straightforward financial support tailored to your needs.',
  },
  {
    heading: 'Flexible repayment terms',
    msg: 'Enjoy simple, stress-free repayment options that are designed to align seamlessly with your business’s cash flow.',
  },
  {
    heading: 'Transparent pricing, no hidden fees',
    msg: 'Enjoy clear and transparent pricing with no hidden charges, ensuring full financial clarity',
  },
];
export const SuccessText = {
  heading: `Congratulations! You're Ready to Go!`,
  desc: `Loan onboarding is successfully completed, and you can now use your credit limit.`,
};

export const WhatsNewConstants = [
  `Bill payments and recharges by BBPS.`,
  `You can now apply for a loan more than once — manage multiple loans easily.`,
  `New products added - Business loan, Gold loan, Loan against property, Personal loan .`,
];

export const DemoLogo =
  'https://kredmint-public.s3.ap-south-1.amazonaws.com/brand_logo/Zambar';
export const CreditScoreFields = [
  {
    label: 'Full Name',
    type: 'text',
    inputType: 'text',
    id: 'fullName',
    placeholder: 'Enter full name',
    form: {
      required: 'Full number is required',
    },
    span: 'one',
  },
  {
    label: 'PAN',
    type: 'text',
    inputType: 'text',
    id: 'pan',
    placeholder: 'PAN',
    max: 10,
    form: {
      required: 'PAN number is required',
      minLength: { value: 10, message: 'PAN number must have 10 characters' },
      maxLength: { value: 10, message: 'PAN number must have 10 characters' },
    },
    span: 'two',
  },
  {
    label: 'DOB as per PAN',
    type: 'date',
    inputType: 'date',
    id: 'dob',
    placeholder: 'DOB as per PAN',
    form: {
      required: 'DOB is required',
    },
    span: 'two',
  },
  {
    label:
      'I agree to terms & conditions and authorize Kredmint Technologies to access credit report from credit bureau',
    type: 'checkbox',
    inputType: 'checkbox',
    id: 'gstCheckbox',
    placeholder: 'GST number',
    form: {
      required: false,
    },
    span: 'one',
  },
];

export const CreditScoreBannerTabs = [
  'Detailed insights',
  '100% safe',
  'No impact on CIBIL',
  'Reliable',
];
export const RetailerPieChartColor = ['#5B8DEA', '#DBE8FF', '#A1C2FF'];

export const PieChartColors = [
  '#14B8A6',
  '#3B82F6',
  '#6366F1',
  '#EC4899',
  '#F59E0B',
  '#FACC15',
];
export const months = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

export const basicDetailConsentForCibil = `Please provide your basic details to fetch the credit score`;
export const ProvidedBy = `Provided by`;

export const HelpOptions = [
  'Money debited but bill not paid',
  'Transaction successful but you did not receive a reference ID',
  'Money debited more than once',
  ' Paid the same bill more than once',
  'Paid wrong account',
  'Others',
];

export const HelpFormConstants = [
  {
    label: 'Mobile Number',
    type: 'number',
    inputType: 'text',
    id: 'cn',
    placeholder: 'Enter Mobile Number',
    form: {
      required: 'Mobile number is required',
    },
  },
  {
    label: 'date',
    type: 'date',
    inputType: 'text',
    id: 'date',
    placeholder: 'Select date',
    form: {
      required: 'Date are required',
    },
  },
  {
    label: 'Describe more details',
    type: 'text',
    inputType: 'text',
    id: 'moreDetails',
    placeholder: 'Describe more details',
    form: {
      required: 'Details are required',
    },
  },
];

export const AnalyticsCardImage = [
  TotalVouchersSvg,
  RedeemedVoucher,
  ExpiredVocuherSvg,
  RedeemerVoucherSvg,
];

export const CreateNewVoucherReq = [
  // {
  //   label: '',
  //   inputType: 'asyncSelect',
  //   id: 'category',
  //   labelKey: ['name', 'id'],
  //   url: GET_CART_CONSTRAINTS_ATTRIBUTES,
  //   params: [{ status: 'Active' }],
  //   apiFor: 'cartConstraintsCategory',
  //   placeholder: 'Select category...',
  //   margin: 'mb-6',
  //   form: {
  //     required: 'Category is required',
  //   },
  // },
  {
    label: '',
    inputType: 'asyncSelect',
    url: PROMOCODE,
    params: [{ isVoucher: true }],
    id: 'sku',
    // apiFor: 'cartConstraints',
    labelKey: ['name', 'id', 'sku'],
    placeholder: 'Select Voucher...',
    margin: 'mb-6',
    // disabled: true,
    filterSelected: true,
    form: {
      required: 'Required!',
    },
  },
  {
    label: '',
    type: 'number',
    id: 'denomination',
    placeholder: 'Enter denomination...',
    form: {
      required: 'Denomination required',
      min: {
        value: 50,
        message: `Denomination can't be less than 50`,
      },
    },
  },
  {
    label: '',
    type: 'number',
    id: 'quantity',
    placeholder: 'Enter quantity...',
    form: {
      max: {
        value: 10000,
        message: 'Max quantity is 10000',
      },
      min: {
        value: 1,
        message: 'Min quantity is 1',
      },
      pattern: {
        value: /^[0-9]+$/,
        message: 'Only whole numbers are allowed',
      },
      required: 'Please enter quantity',
    },
  },
  {
    label: '',
    type: 'date',
    id: 'expDate',
    placeholder: 'Expiry date...',
    form: {
      required: 'Date required!',
    },
  },
];

export const VoucherReqStates = {
  id: '',
  expDate: '',
  denomination: '',
  quantity: '',
  withPin: '',
  // sku: '',
};

export const CreateProductConst = [
  {
    label: 'Name',
    id: 'name',
    type: 'text',
    placeholder: 'Enter name',
    form: {
      required: 'Required!',
    },
  },
  {
    label: 'SKU',
    id: 'sku',
    type: 'text',
    placeholder: 'Enter SKU',
    form: {
      required: 'Required!',
    },
  },
  {
    label: 'Categories',
    id: 'categories',
    inputType: 'text',
    // url: CATEGORIES_SEARCH,

    // optionLabel: 'name',
    // optionValue: 'externalId',
    placeholder: 'Enter category',
    form: {
      required: 'Required!',
    },
  },
  {
    label: 'Brand Name',
    id: 'brandName',
    type: 'text',
    placeholder: 'Enter brand name',
    form: {
      required: 'Required!',
    },
  },
  // {
  //   label: 'Min',
  //   id: 'min',
  //   type: 'number',
  //   placeholder: 'Enter min',
  //   form: {
  //     required: 'Required!',
  //   },
  // },
  // {
  //   label: 'Max',
  //   id: 'max',
  //   type: 'number',
  //   placeholder: 'Enter max',
  //   form: {
  //     required: 'Required!',
  //   },
  // },
  {
    label: 'MRP',
    id: 'mrp',
    type: 'number',
    placeholder: 'Enter MRP',
    form: {
      required: 'Required!',
    },
  },
  {
    label: 'Selling Price',
    id: 'sellingPrice',
    type: 'number',
    placeholder: 'Enter Selling Price',
    form: {
      required: 'Required!',
    },
  },
  // {
  //   label: 'Discount type',
  //   id: 'discountType',
  //   inputType: 'select',
  //   placeholder: 'Select discount type!',
  //   options: [
  //     {
  //       name: 'Percentage',
  //       value: 'PERCENTAGE',
  //     },
  //     {
  //       name: 'Value',
  //       value: 'value',
  //     },
  //   ],
  //   form: {
  //     required: 'Please select type!',
  //   },
  // },
  // {
  //   label: 'Discount value',
  //   id: 'discountValue',
  //   type: 'number',
  //   placeholder: 'Ente discount',
  //   form: {
  //     required: 'Please enter a value!',
  //   },
  // },
  // {
  //   label: 'Usage limit perUser',
  //   id: 'usageLimitPerUser',
  //   type: 'number',
  //   placeholder: 'Enter usage limit perUser',
  //   form: {
  //     required: 'Please select a date!',
  //   },
  // },
  // {
  //   label: 'Start date',
  //   id: 'startDate',
  //   type: 'date',
  //   placeholder: 'Enter start date',
  //   form: {
  //     required: 'Please select a date!',
  //   },
  // },
  // {
  //   label: 'Expiry date',
  //   id: 'expiryDate',
  //   type: 'date',
  //   placeholder: 'Enter expiry date!',
  // },
  // {
  //   label: 'Valid days of week',
  //   id: 'validDaysOfWeek',
  //   inputType: 'multiSelectWithSearch',
  //   selectProps: [
  //     { label: 'Monday', value: 'MONDAY' },
  //     { label: 'Tuesday', value: 'TUESDAY' },
  //     { label: 'Wednesday', value: 'WEDNESDAY' },
  //     { label: 'Thursday', value: 'THURSDAY' },
  //     { label: 'Friday', value: 'FRIDAY' },
  //     { label: 'Saturday', value: 'SATURDAY' },
  //     { label: 'Sunday', value: 'SUNDAY' },
  //   ],
  //   placeholder: 'Select valid days',
  // },
  // {
  //   label: 'User segment',
  //   id: 'userSegment',
  //   inputType: 'select',
  //   placeholder: 'Enter user segment',
  //   options: [
  //     { name: 'New users', value: 'NEW_USERS' },
  //     { name: 'Old users', value: 'OLD_USERS' },
  //   ],
  //   form: {
  //     required: 'Please select user segment!',
  //   },
  // },
  // {
  //   label: 'Redemption mode',
  //   id: 'redemptionMode',
  //   inputType: 'select',
  //   labelMb: `mb-[6px]`,
  //   placeholder: 'Select mode',
  //   options: [
  //     {
  //       name: 'Online',
  //       value: 'ONLINE',
  //     },
  //     {
  //       name: 'Offline',
  //       value: 'OFFLINE',
  //     },
  //   ],
  //   form: {
  //     required: 'Required!',
  //   },
  // },
  // {
  //   label: 'Redemption channel',
  //   id: 'redemptionChannel',
  //   inputType: 'select',
  //   placeholder: 'Select redemption channel',
  //   options: [
  //     {
  //       name: 'App',
  //       value: 'APP',
  //     },
  //   ],
  //   form: {
  //     required: 'Required!',
  //   },
  // },
  // {
  //   label: 'Allowed payment modes',
  //   id: 'allowedPaymentModes',
  //   inputType: 'multiSelectWithSearch',
  //   selectProps: [
  //     {
  //       label: 'Credit card',
  //       value: 'CREDIT_CARD',
  //     },
  //     {
  //       label: 'Wallet',
  //       value: 'WALLET',
  //     },
  //     {
  //       label: 'UPI',
  //       value: 'UPI',
  //     },
  //   ],
  //   placeholder: 'Payment modes',
  //   form: {
  //     required: 'Select payment modes!',
  //   },
  // },
  // {
  //   label: 'Description',
  //   id: 'description',
  //   inputType: 'textarea',
  //   span: 'three',
  //   placeholder: 'Enter description',
  // },
  // {
  //   label: 'Terms & conditions',
  //   id: 'termsAndConditions',
  //   type: 'textarea',
  //   span: 'three',
  //   placeholder: 'Enter terms & conditions',
  // },
];

export const CreateProductStates = {
  sku: '',
  name: '',
  mrp: '',
  sellingPrice: '',
  description: '',
  // min: '',
  // max: '',
  // categories: [],
  // termsAndConditions: '',
  brandName: '',
  // discountType: '',
  // discountValue: '',
  // usageLimitPerUser: '',
  // startDate: '',
  // expiryDate: '',
  // validDaysOfWeek: '',
  // userSegment: '',
  // redemptionMode: '',
  // redemptionChannel: '',
  // allowedPaymentModes: '',
};

export const VoucherUrls = [
  `/promocode/dashboard/`,
  '/vouchers/',
  '/promocode/',
  '/vouchers/orders/',
  '/vouchers/products/',
];
export const indianStates = [
  { label: 'Andhra Pradesh', value: 'Andhra Pradesh' },
  { label: 'Arunachal Pradesh', value: 'Arunachal Pradesh' },
  { label: 'Assam', value: 'Assam' },
  { label: 'Bihar', value: 'Bihar' },
  { label: 'Chhattisgarh', value: 'Chhattisgarh' },
  { label: 'Goa', value: 'Goa' },
  { label: 'Gujarat', value: 'Gujarat' },
  { label: 'Haryana', value: 'Haryana' },
  { label: 'Himachal Pradesh', value: 'Himachal Pradesh' },
  { label: 'Jharkhand', value: 'Jharkhand' },
  { label: 'Karnataka', value: 'Karnataka' },
  { label: 'Kerala', value: 'Kerala' },
  { label: 'Madhya Pradesh', value: 'Madhya Pradesh' },
  { label: 'Maharashtra', value: 'Maharashtra' },
  { label: 'Manipur', value: 'Manipur' },
  { label: 'Meghalaya', value: 'Meghalaya' },
  { label: 'Mizoram', value: 'Mizoram' },
  { label: 'Nagaland', value: 'Nagaland' },
  { label: 'Odisha', value: 'Odisha' },
  { label: 'Punjab', value: 'Punjab' },
  { label: 'Rajasthan', value: 'Rajasthan' },
  { label: 'Sikkim', value: 'Sikkim' },
  { label: 'Tamil Nadu', value: 'Tamil Nadu' },
  { label: 'Telangana', value: 'Telangana' },
  { label: 'Tripura', value: 'Tripura' },
  { label: 'Uttar Pradesh', value: 'Uttar Pradesh' },
  { label: 'Uttarakhand', value: 'Uttarakhand' },
  { label: 'West Bengal', value: 'West Bengal' },
  {
    label: 'Andaman and Nicobar Islands',
    value: 'Andaman and Nicobar Islands',
  },
  { label: 'Chandigarh', value: 'Chandigarh' },
  {
    label: 'Dadra and Nagar Haveli and Daman and Diu',
    value: 'Dadra and Nagar Haveli and Daman and Diu',
  },
  { label: 'Delhi', value: 'Delhi' },
  { label: 'Jammu and Kashmir', value: 'Jammu and Kashmir' },
  { label: 'Ladakh', value: 'Ladakh' },
  { label: 'Lakshadweep', value: 'Lakshadweep' },
  { label: 'Puducherry', value: 'Puducherry' },
];
export const indianCities = [
  { label: 'Mumbai', value: 'Mumbai' },
  { label: 'Delhi', value: 'Delhi' },
  { label: 'Noida', value: 'Noida' },
  { label: 'Bengaluru', value: 'Bengaluru' },
  { label: 'Hyderabad', value: 'Hyderabad' },
  { label: 'Ahmedabad', value: 'Ahmedabad' },
  { label: 'Chennai', value: 'Chennai' },
  { label: 'Kolkata', value: 'Kolkata' },
  { label: 'Pune', value: 'Pune' },
  { label: 'Jaipur', value: 'Jaipur' },
  { label: 'Surat', value: 'Surat' },
  { label: 'Lucknow', value: 'Lucknow' },
  { label: 'Kanpur', value: 'Kanpur' },
  { label: 'Nagpur', value: 'Nagpur' },
  { label: 'Indore', value: 'Indore' },
  { label: 'Bhopal', value: 'Bhopal' },
  { label: 'Patna', value: 'Patna' },
  { label: 'Vadodara', value: 'Vadodara' },
  { label: 'Ludhiana', value: 'Ludhiana' },
  { label: 'Agra', value: 'Agra' },
  { label: 'Nashik', value: 'Nashik' },
];

// promocodes consts
export const constraintsValidityForm = [
  {
    label: 'From Date',
    type: 'date',
    min: 'true',
    id: 'constraintsForm',
    placeholder: '',
  },
  {
    label: 'To Date',
    type: 'date',
    id: 'constraintsTill',
    placeholder: '',
  },
];
export const createPromoCode = [
  // {
  //   label: 'Type',
  //   inputType: 'select',
  //   id: 'promocodeTypeCopy',
  //   placeholder: 'Select type...',
  //   disabled: true,
  //   selectProps: [
  //     { label: 'COUPON', value: 'COUPON' },
  //     { label: 'VOUCHER', value: 'VOUCHER' },
  //   ],
  //   form: {
  //     required: 'Type is required',
  //   },
  // },
  {
    label: 'Valid from',
    type: 'date',
    id: 'validFrom',
    min: true,
    form: {
      required: 'Valid from is required',
    },
  },
  {
    label: 'Valid till',
    type: 'date',
    id: 'validTill',
    form: {
      required: 'Valid till is required',
    },
  },
  {
    label: 'Maximum uses',
    type: 'number',
    id: 'maxUses',
    placeholder: 'Enter...',
    form: {
      required: 'Maximum uses are required',
    },
  },

  {
    label: 'Auto apply',
    inputType: 'select',
    id: 'autoApply',
    placeholder: 'Select Yes or No...',
    selectProps: [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ],
    form: {
      required: "Please select 'Yes' or 'No'",
    },
  },
  {
    label: 'Description',
    type: 'textarea',
    id: 'couponDescription',
    span: 'three',
    className: '!max-h-fit !min-h-fit',
    placeholder: 'Enter description...',
    form: {
      required: 'Description is required',
    },
  },
];
export const CopyPromoCodeForm = [
  {
    label: 'Promocode Type',
    inputType: 'select',
    id: 'promocodeTypeCopy',
    placeholder: 'select promocode type...',
    disabled: true,
    selectProps: [
      { label: 'COUPON', value: 'COUPON' },
      { label: 'SCHEME', value: 'SCHEME' },
    ],
    form: {
      required: 'Promocode type is required',
    },
  },
  {
    label: 'Valid from',
    type: 'date',
    id: 'validFromCopy',
    min: true,
    form: {
      required: 'Valid from is required',
    },
  },
  {
    label: 'Valid till',
    type: 'date',
    id: 'validTillCopy',
    form: {
      required: 'Valid till is required',
    },
  },
  {
    label: 'Maximum uses',
    type: 'number',
    id: 'maxUsesCopy',
    placeholder: 'Enter...',
    form: {
      required: 'Maximum uses are required',
    },
  },

  {
    label: 'Auto apply',
    inputType: 'select',
    id: 'autoApplyCopy',
    placeholder: 'Select Yes or No...',
    selectProps: [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ],
    form: {
      required: "Please select 'Yes' or 'No'",
    },
  },
  {
    label: 'Description',
    type: 'text',
    id: 'couponDescriptionCopy',
    placeholder: 'Enter description...',
    form: {
      required: 'Description is required',
    },
  },
];
export const CopyRuleConfig = [
  {
    label: 'Condition',
    type: 'textarea',
    disabled: true,
    span: 'two',
    id: 'conditionCopy',
    placeholder: 'Condition...',
  },
  {
    label: 'Action',
    type: 'textarea',
    disabled: true,
    span: 'two',
    id: 'actionCopy',
    placeholder: 'Action...',
  },
];
export const StateDataForCopyPromocode = {
  couponDescriptionCopy: '',
  promocodeTypeCopy: '',
  validFromCopy: '',
  validTillCopy: '',
  maxUsesCopy: '',
  autoApplyCopy: '',
  constraintsFormCopy: '',
  constraintsTillCopy: '',
  conditionCopy: '',
  actionCopy: '',
};

export const StateDataForAddPromocode = {
  couponDescription: '',
  context: '',
  attribute: '',
  operator: '',
  value: '',
  validFrom: '',
  validTill: '',
  maxUses: '',
  autoApply: '',
  constraintsForm: '',
  constraintsTill: '',
  isVoucher: '',
};

export const createAndPromocode = [
  {
    label: 'Context',
    inputType: 'select',
    id: 'andContext',
    placeholder: 'Select...',
    selectProps: [],
  },
  {
    label: 'Attribute',
    inputType: 'select',
    id: 'andAttribute',
    disabelFields: ['andContext'],
    validateFeild: ['andContext'],
    placeholder: 'select...',
    selectProps: [],
  },
  {
    label: 'Operator',
    inputType: 'select',
    id: 'andOperator',
    validateFeild: ['andAttribute'],
    disabelFields: ['andAttribute'],
    placeholder: 'select...',
    selectProps: [
      { label: 'Equal to', value: '==' },
      { label: 'Greater than', value: '>' },
      { label: 'Greater than equal', value: '>=' },
    ],
  },
  {
    label: 'Value',
    type: 'text',
    id: 'andValue',
    disabelFields: ['andOperator'],
    validateValueFeild: ['andOperator'],
    placeholder: 'Enter Value',
  },
];

export const StateDataForAnd = {
  andContext: '',
  andAttribute: '',
  andOperator: '',
  andValue: '',
};
export const simpleRuleState = {
  ruleConfig: '',
};
export const newActionConst = [
  {
    label: 'Offer type',
    id: 'offerSkuType',
    form: { required: 'Required!' },
    inputType: 'select',
    type: 'select',
    placeholder: 'Select Type...',
    selectProps: [
      {
        label: 'Cart',
        value: 'cart',
      },
      // {
      //   label: 'Item',
      //   value: 'item',
      // },
      {
        label: 'Free SKU',
        value: 'freeSku',
      },
    ],
  },
  {
    // item case
    label: 'Applicable to',
    id: 'applicable',
    inputType: 'select',
    placeholder: 'select...',
    selectProps: [
      {
        label: 'All',
        value: 'all',
      },
      {
        label: 'SKU',
        value: 'sku',
      },
    ],
    form: { required: 'Required!' },
  },
  {
    // item case
    label: 'Select SKU',
    id: 'actionSku',
    url: GET_CART_CONSTRAINTS_ATTRIBUTES,
    inputType: 'asyncSelect',
    apiFor: 'cartConstraints',
    placeholder: 'select...',
    form: { required: 'Required!' },
  },
  {
    label: 'Discount type',
    id: 'discType',
    inputType: 'select',
    form: { required: 'Required!' },
    placeholder: 'Select...',
    selectProps: [
      {
        label: 'Percent',
        value: 'PERCENT',
      },
      {
        label: 'Value',
        value: 'VALUE',
      },
    ],
  },
  {
    label: 'Value',
    id: 'discVal',
    inputType: 'number',
    form: { required: 'Required!' },
    placeholder: 'Enter...',
  },
];
export const stateSkuAction = {
  offerSkuType: '',
  discType: '',
  discVal: '',
  applicable: '',
  skuHashMap: {},
};

export const CreatePrimaryConstraints = [
  {
    label: 'Primary Constraints',
    id: 'primaryConstraints',
    inputType: 'select',
    placeholder: 'Select...',
    selectProps: [],
  },
  {
    label: 'Primary Constraints Attributes',
    id: 'primaryConstAttr',
    // inputType: 'multiSelectWithSearch',
    topLabel: true,
    inputType: 'stateAutoComplete',
    borderColor: '#70747b',
    borderRadius: 5,
    // className: '!w-full !mb-2',
    span: 'col-span-4',
    disabled: true,
    // minHeight: 28,
    selectProps: [],
    placeholder: 'Search...',
  },
];
export const CreateCartConstraints = [
  {
    label: 'Cart Constraints',
    id: 'cartConstraints',
    inputType: 'select',
    placeholder: 'Select...',
    selectProps: [],
  },
  {
    label: 'Cart Constraints Attributes',
    id: 'cartConstAttr',
    inputType: 'multiSelectWithSearch',
    span: 'col-span-3',
    topLabel: true,
    borderColor: '#70747b',
    borderRadius: 5,
    // className: '!w-full !mb-2',
    // minHeight: 28,
    selectProps: [],
    placeholder: 'Select...',
  },
  // {
  //   label: 'All included',
  //   type: 'checkbox',
  //   className: 'flex items-center',
  //   id: 'isCartConstAttr',
  // },
];
export const PrimaryConstStateData = {
  primaryConstraints: '',
  primaryConstAttr: '',
};
export const CartConstStateData = {
  cartConstraints: '',
  isCartConstAttr: false,
  cartConstAttr: '',
};

export const filterOptions = [
  {
    label: 'Promocode Type',
    value: '',
  },
  {
    label: 'All',
    value: ' ',
  },
  {
    label: 'Scheme',
    value: true,
  },
  {
    label: 'Coupon',
    value: false,
  },
];
export const META_TITLE = {
  HOME: 'Kredmint - Dashboard',
  ON_BOARDING: 'Kredmint - Loan On-Boarding',
  LOANS: 'Kredmint - Loans Overview',
  OFFERS: 'Kredmint - Offers',
  HISTORY: 'Kredmint - Bill Payments Summary',
  PRODUCT: 'Kredmint - Loan Product Details',
  CIBIL: 'Kredmint - Cibil',
  LOGIN: 'Kredmint - Login',
  OTP: 'Kredmint - Otp Verify',
  AUTH: 'Kredmint - Partner Gateway',
  GOLD_LOAN: 'Kredmint - Gold Loan',
  LAP: 'Kredmint - Loan Against Property',
  BRAND: 'Kredmint - Brands Offering',
  OFFER_DETAILS: 'Kredmint - Offer Details',
  COUPON_DETAILS: 'Kredmint - Coupon Details',
};

export const VerificationText = 'verified successfully ✅';
