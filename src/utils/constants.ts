import PrivacySvg from '@/public/privacy.svg';
import RbiSvg from '@/public/RBI.svg';
import SecureSvg from '@/public/secure2.svg';

export const CookieNames = [
  'pageId',
  'prevPgId',
  'userId',
  'token',
  'mobile',
  'accountId',
  'refreshToken',
  'version',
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
    pageName: 'Business Details',
    route: '/business-details/',
    headings: BusinessDetailsScreenText,
  },
  // {
  //   pageName: 'Pan Details',
  //   route: '/pan-details/',
  //   headings: PanDetailScreenText,
  // },
  {
    pageName: 'Director Details',
    route: '/director-details/',
    headings: DirectorDetailsScreenText,
  },
  {
    pageName: 'Bank Details',
    route: '/bank-details/',
    headings: BankDetailsScreenText,
  },
  {
    pageName: 'ITR Details',
    route: '/itr-details/',
    headings: ItrDetailsScreenText,
  },
  {
    pageName: 'GST Details',
    route: '/gst-details/',
    headings: GstInfoScreenText,
  },
  // {
  //   pageName: 'Confirm Kyc',
  //   route: '/confirm-kyc/',
  //   headings: ConfirmKycScreenText,
  // },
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
    label: 'Name As Per PAN',
    type: 'text',
    inputType: 'text',
    id: 'name',
    placeholder: 'Name As Per PAN',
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
    label: 'Aadhar Number',
    type: 'number',
    inputType: 'number',
    id: 'aadharNumber',
    max: 12,
    placeholder: 'Aadhar Number',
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
    label: 'Date of birth',
    type: 'date',
    inputType: 'date',
    id: 'dob',
    placeholder: 'date of birth',
    form: {
      required: 'DOB is required',
    },
    span: 'two',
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
    label: 'Current Address',
    span: 'one',
  },
  ...AddressConstants,
  {
    inputType: 'heading',
    label: 'Permanent Address',
    span: 'one',
  },
  {
    inputType: 'checkbox',
    label: 'Same as current address',
    span: 'one',
    id: 'checkbox',
  },
  {
    label: 'Address Line 1',
    type: 'text',
    inputType: 'text',
    id: 'paddressLine1',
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
    id: 'paddressLine2',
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
    id: 'paddressLine3',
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
    disabled: true,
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
    label: 'Upload Files(s)',
    type: 'file',
    inputType: 'file',
    id: 'bankFile',
    placeholder: 'Upload Files(s)',
    docType: 'Bank_Statement',
    form: {
      required: false,
    },
    span: 'two',
    files: [],
    docCount: 100,
    style: '!z-[799]',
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
    subTitle: 'Get to know all your account summary',
  },
  Faq: {
    title: 'All your questions answered',
    subTitle: 'Get to know all your account summary',
    data: [
      {
        ques: 'What is Kredmint?',
        answer: `Kredmint is a Noida-based fintech startup founded in 2022, specializing in providing digital financial solutions to Micro, Small, and Medium Enterprises (MSMEs). The company offers a range of services, including working capital loans, invoice discounting, term loans, and embedded finance products, aiming to support businesses in their growth and operational needs. By leveraging transaction data and advanced analytics, Kredmint assesses the creditworthiness of businesses, enabling access to funding without the need for traditional collateral.`,
      },
      {
        ques: 'Who all are our brands?',
        answer: `Kredmint is a Noida-based fintech startup founded in 2022, specializing in providing digital financial solutions to Micro, Small, and Medium Enterprises (MSMEs). The company offers a range of services, including working capital loans, invoice discounting, term loans, and embedded finance products, aiming to support businesses in their growth and operational needs. By leveraging transaction data and advanced analytics, Kredmint assesses the creditworthiness of businesses, enabling access to funding without the need for traditional collateral.`,
      },
      {
        ques: 'What is Kredmint?',
        answer: `Kredmint is a Noida-based fintech startup founded in 2022, specializing in providing digital financial solutions to Micro, Small, and Medium Enterprises (MSMEs). The company offers a range of services, including working capital loans, invoice discounting, term loans, and embedded finance products, aiming to support businesses in their growth and operational needs. By leveraging transaction data and advanced analytics, Kredmint assesses the creditworthiness of businesses, enabling access to funding without the need for traditional collateral.`,
      },
      {
        ques: 'What is Kredmint?',
        answer: `Kredmint is a Noida-based fintech startup founded in 2022, specializing in providing digital financial solutions to Micro, Small, and Medium Enterprises (MSMEs). The company offers a range of services, including working capital loans, invoice discounting, term loans, and embedded finance products, aiming to support businesses in their growth and operational needs. By leveraging transaction data and advanced analytics, Kredmint assesses the creditworthiness of businesses, enabling access to funding without the need for traditional collateral.`,
      },
    ],
  },
  CustomerReview: {
    title: 'What do our customers say',
    subTitle: 'Get to know all your account summary',
  },
};
