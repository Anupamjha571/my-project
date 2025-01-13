export const LoginScreenText = {
  title: 'Welcome to Kredmint',
  subTitle: 'Enter your mobile number to continue',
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
      placeholder: 'Enter your phone number',
      form: {
        required: 'Phone number is required',
        maxLength: 10,
      },
    },
  ],
};

export const OtpScreenText = {
  title: 'Enter the 4-digit OTP sent to',
  subTitle: '',
  didNot: `Didn't receive the OTP? Retry in `,
  secondsVia: ' seconds via:',
  sms: 'SMS',
  whatsApp: 'WhatsApp',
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
        maxLength: 10,
      },
    },
  ],
};

export const DocumentReqScreenText = {
  title: 'Below are the documents required for the loan application:',
  subTitle: '',
};
