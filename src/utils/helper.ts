/* eslint-disable prefer-const */
import type { IncomingMessage } from 'http';
import moment from 'moment';
import type { GetServerSidePropsContext } from 'next';
import Router from 'next/router';

import PaymentPendingSvg from '@/public/payment-pending.svg';

import { BASIC_TOKEN_V1, REFRESH_TOKEN_V1 } from './APIConstant';
import { ImageConstants, SpanValues } from './constants';
import type { SubType, TyType } from './interfaceConstants';

export const capitalize = (str: string) => {
  const arr = str?.split(' ');

  for (let i = 0; i < arr?.length; i += 1) {
    arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1).toLowerCase();
  }

  return arr?.join(' ');
};

export const TitleCaseCapitalize = (str: string) => {
  const arr = str?.split(/[\s_]+/);

  for (let i = 0; i < arr?.length; i += 1) {
    if (i === 0)
      arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1).toLowerCase();
    else
      arr[i] = arr[i].charAt(0).toLowerCase() + arr[i].slice(1).toLowerCase();
  }

  return arr?.join(' ');
};

export const sendDeeplink = (path: string, query: string) => {
  // const url = `https://merchant-dev.kredmint.in/kredmintlink/${path}?${query}`;
  const url = `kredmintlink://${path}?${query}`;

  // const url = `exp://192.168.0.101:19000/--/${path}?${query}`;

  window.location.href = url;
};

export const sendMessageToApp = (dataJson) => {
  if (!window || typeof window === 'undefined') {
  } else if (window?.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(JSON.stringify(dataJson));
  }
};

export const setLocalStorage = (key, value) => {
  localStorage.setItem(key, value);
  if (!window || typeof window === 'undefined') {
  } else if (window?.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(
      JSON.stringify({
        message: 'set_item_localStorage',
        payload: {
          key: `web_${key}`,
          value,
        },
      })
    );
  }
};

export const deleteLocalStorage = (key) => {
  localStorage.removeItem(key);
  if (!window || typeof window === 'undefined') {
  } else if (window?.ReactNativeWebView) {
    window.ReactNativeWebView.postMessage(
      JSON.stringify({
        message: 'delete_item_localStorage',
        payload: {
          key: `web_${key}`,
        },
      })
    );
  }
};

export const formatCurrency = (amount: number) => {
  return amount?.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    // style: 'currency',
    // currency: 'INR',
  });
};

export const disableField = (form: any, disable: boolean, field: string) => {
  return form.map((obj: { id: string }) => {
    if (obj?.id === field) {
      return { ...obj, disabled: disable };
    }
    return obj;
  });
};

export function getWindowDimensions() {
  if (typeof window !== 'undefined') {
    const { innerWidth: width, innerHeight: height } = window;
    return {
      width,
      height,
    };
  }
  return {
    width: 0,
    height: 0,
  };
}

export const getStatusColor = (status: string) => {
  let statusColor = '';
  if (status === 'PAID') {
    statusColor = 'text-[#58BF68]';
  } else if (status === 'PARTIAL_PAID') {
    statusColor = 'text-[#FF9A6C]';
  } else {
    statusColor = 'text-red-100';
  }
  return statusColor;
};

export const getStatusWords = (status: string) => {
  let statusWord = '';
  if (status === 'PAID') {
    statusWord = 'Paid';
  } else if (status === 'PARTIAL_PAID') {
    statusWord = 'Partial Paid';
  } else if (status === 'CANCELLED') {
    statusWord = 'Cancelled';
  } else {
    statusWord = 'UnPaid';
  }
  return statusWord;
};

export const getValueAndLabel = (columnData) => {
  return columnData
    ?.filter((column) => column?.show !== undefined)
    .map((column) => {
      return {
        value: column.accessor,
        label: column.Header,
      };
    });
};

export const getTrimmedData = (obj) => {
  if (obj && typeof obj === 'object') {
    Object.keys(obj).map((key) => {
      if (typeof obj[key] === 'object') {
        getTrimmedData(obj[key]);
      } else if (typeof obj[key] === 'string') {
        obj[key] = obj[key].trim();
      }
    });
  }
  return obj;
};

export const getActualPaymentForPartner = (
  amt: number,
  inRate: number,
  tds: number
) => {
  const tdsAmount = amt * (tds / 100);

  const intrest = ((amt * (inRate / 100)) / 365) * 30;
  const actualAmt = amt - (tdsAmount + intrest);

  return Math.round(actualAmt);
};

export function getDateIntoMS(date) {
  if (!date) return;
  const [day, month, year] = date.split('-');

  // Create a new Date object using the parsed values
  const myDate = new Date(`${year}-${month}-${day}`);

  // Convert the date to milliseconds
  const milliseconds = myDate.getTime();
  return milliseconds;
}

export function areConsecutiveDays(date1: number, date2: number) {
  // Calculate the difference in milliseconds
  const diffInMS = Math.abs(date2 - date1);

  // Number of milliseconds in a day (24 hours * 60 minutes * 60 seconds * 1000 milliseconds)
  const millisecondsInDay = 24 * 60 * 60 * 1000;

  // Check if the difference is equal to the number of milliseconds in a day
  return diffInMS === millisecondsInDay;
}

export const redirectToExternalWebsite = (data) => {
  window.location.href = data?.payload?.data?.lenderStepUrl;
};

export const getMinDate = (): string => {
  const currentDate = new Date();
  const minDate = new Date(
    currentDate.getFullYear() - 21,
    currentDate.getMonth(),
    currentDate.getDate()
  );
  return minDate.toISOString().split('T')[0];
};

const getCurrentFinancialYear = () => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // Month is zero-based
  const isCurrentFinancialYear = currentMonth >= 4; // In India, financial year starts from April (month 4)
  return isCurrentFinancialYear ? currentYear : currentYear - 1;
};

export const getLastTwoFinancialYears = () => {
  const currentFinancialYear = getCurrentFinancialYear();
  const lastFinancialYear = currentFinancialYear - 1;
  const secondLastFinancialYear = currentFinancialYear - 2;
  return [
    {
      type: 'file',
      id: `itr_1`,
      fileLabel: `Itr ${currentFinancialYear - 1}-${currentFinancialYear}`,
      docType: `ITR_${currentFinancialYear - 1}_${currentFinancialYear}`,
      placeholder: `ITR ${currentFinancialYear - 1}-${currentFinancialYear}`,
      name: '',
      fileId: '',
      isUploaded: '',
      form: {
        required: `Itr ${
          currentFinancialYear - 1
        }-${currentFinancialYear} is required`,
      },
    },
    {
      type: 'file',
      id: `itr_2`,
      fileLabel: `Itr ${secondLastFinancialYear}-${lastFinancialYear}`,
      docType: `ITR_${secondLastFinancialYear}_${lastFinancialYear}`,
      placeholder: `ITR ${secondLastFinancialYear}-${lastFinancialYear}`,
      isUploaded: '',
      name: '',
      fileId: '',
      form: {
        required: `Itr ${secondLastFinancialYear}-${lastFinancialYear} is required`,
      },
    },
  ];
};

export function parseCookies(req: IncomingMessage): Record<string, string> {
  const cookieHeader = req.headers.cookie || '';
  return Object.fromEntries(
    cookieHeader
      .split(';')
      .map((cookie) => cookie.trim().split('='))
      .map(([key, ...val]) => [key, decodeURIComponent(val.join('='))])
  );
}

export async function RefreshAuthToken(
  token: string | undefined,
  refreshToken: string | undefined,
  endpoint: string
): Promise<any> {
  if (!token || !refreshToken) {
    return null;
  }

  // const refreshTokenBody = {
  //   token,
  //   refreshToken,
  // };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: BASIC_TOKEN_V1,
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    }).toString(),
  });

  if (response.status === 401 && typeof window !== 'undefined') {
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
    document.cookie =
      'refreshToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
    document.cookie = 'userId=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
    Router.replace('/login');
    return;
  }
  const data = await response.json();

  if (typeof window !== 'undefined') {
    // Delete cookies
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
    document.cookie =
      'refreshToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';

    // Set cookies
    document.cookie = `token=${data.access_token}; path=/;`;
    document.cookie = `refreshToken=${data.refresh_token}; path=/;`;
  }
  return data;
}

export async function fetchWithAuth(
  endpoint: string,
  token: string | undefined,
  context: GetServerSidePropsContext,
  customHeaders?: any
) {
  const { req, res } = context;

  const cookies = parseCookies(req);
  const { refreshToken } = cookies;

  const makeRequest = async (authToken?: string) => {
    return fetch(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authToken || token}`,
        ...customHeaders,
      },
    });
  };

  try {
    let response = await makeRequest();

    if (response.status === 401) {
      // Refresh token flow
      const refreshed = await RefreshAuthToken(
        token,
        refreshToken,
        REFRESH_TOKEN_V1
      );

      if (refreshed?.access_token) {
        // Set new tokens in cookie (server-side)
        res.setHeader('Set-Cookie', [
          `token=${refreshed.access_token}; Path=/;`,
          `refreshToken=${refreshed.refresh_token}; Path=/;`,
        ]);

        // Retry with new token
        response = await makeRequest(refreshed.access_token);
      } else {
        const destination = '/login';

        return {
          redirect: {
            destination,
            permanent: false,
          },
        };
      }
    }

    // if (!response.ok) {
    //   const destination = '/login';

    //   return {
    //     redirect: {
    //       destination,
    //       permanent: false,
    //     },
    //   };
    // }

    const data = await response.json();
    return {
      props: { data },
    };
  } catch (error) {
    console.error('Fetch failed:', error);
    return {
      props: { data: null, error: 'Fetch failed' },
    };
  }

  const apiRes = await fetch(endpoint, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (apiRes.status === 401 && !context.req) {
    // If it's a client-side redirect
    Router.replace('/login');
    return { props: {} }; // Return empty props to prevent flickering
  }
  if (apiRes.status === 401) {
    return {
      props: {
        data: {
          res: 401,
        },
      },
    };
  }

  const data = await apiRes.json();
  return {
    props: {
      data,
    },
  };
}

export const flattenObject = (obj, parentKey = '', res = {}) => {
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const propName = parentKey ? `${parentKey}.${key}` : key;
      if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        flattenObject(obj[key], propName, res);
      } else {
        res[propName] = obj[key];
      }
    }
  }
  return res;
};

export function convertToTitleCase(str: string | undefined) {
  if (!str) return;
  if (str === '/') return 'Dashboard';

  // Remove leading and trailing slashes
  const trimmedStr = str?.replace(/^\/|\/$/g, '');

  // Split the string by hyphen
  const words = trimmedStr?.split(/[_/]/);

  // Capitalize the first letter of each word and join them with a space
  const titleCaseStr = words
    ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return titleCaseStr;
}

export function camelCaseToWords(str: string) {
  if (!str) return;

  // Insert space before each capital letter and capitalize the first letter
  const spaced = str.replace(/([A-Z])/g, ' $1');
  // Trim and capitalize first character
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export const getMonthGstName = () => {
  let today = new Date();
  let currentMonth = today.getMonth(); // current month (0-11)
  let currentYear = today.getFullYear(); // current year

  // Determine the starting month of the last financial year (April as starting month)
  let startMonth = currentMonth >= 3 ? 3 : 3 - 12; // April is month 3 (0-based index)

  // Calculate the previous financial year
  let startYear = currentMonth >= 3 ? currentYear - 1 : currentYear - 2;

  // Create an array to hold the last 12 months of the previous financial year
  let months = [];

  // Loop backwards to get the last 12 months
  for (let i = startMonth; months.length < 12; i++) {
    if (i < 0) {
      // Adjust for negative months (e.g., wrap around to previous year)
      months.push({
        type: 'file',
        id: `${i}`,
        isUploaded: '',
        fileLabel: 'Gst',
        fileId: '',
        docType: `GST_STATEMENT_${moment()
          .month(i + 12)
          .format('MMM')
          .toUpperCase()}_${moment()
          .year(startYear)
          .month(i + 12)
          .format('YYYY')
          .toUpperCase()}`,
        placeholder: moment()
          .year(startYear)
          .month(i + 12)
          .format('MMM YYYY'),
        form: {
          required: `GST_STATEMENT_${moment()
            .year(startYear)
            .month(i + 12)
            .format('MMM YYYY')
            .toUpperCase()} is required`,
        },
      });
    } else {
      months.push({
        type: 'file',
        id: `${i}`,
        isUploaded: '',
        fileLabel: 'Gst',
        fileId: '',
        docType: `GST_STATEMENT_${moment()
          .month(i)
          .format('MMM')
          .toUpperCase()}_${moment()
          .year(startYear)
          .month(i)
          .format('YYYY')
          .toUpperCase()}`,
        placeholder: moment().year(startYear).month(i).format('MMM YYYY'),
        form: {
          required: `GST_STATEMENT_${moment()
            .year(startYear)
            .month(i)
            .format('MMM YYYY')
            .toUpperCase()} is required`,
        },
      });
    }
  }

  return months;
};

export function getQuarterGstName() {
  const lastTwoQuarter = [];
  for (let i = 4; i > 0; i -= 1) {
    const quarter = `${moment()
      .subtract(3 * i, 'month')
      .startOf('quarter')
      .format('MMM')
      .toUpperCase()}_${moment()
      .subtract(3 * i, 'month')
      .endOf('quarter')
      .format('MMM_YYYY')
      .toUpperCase()}`;
    const quarterName = `${moment()
      .subtract(3 * i, 'month')
      .startOf('quarter')
      .format('MMM_YYYY')
      .toUpperCase()}_${moment()
      .subtract(3 * i, 'month')
      .endOf('quarter')
      .format('MMM_YYYY')
      .toUpperCase()}`;

    const dateData = {
      type: 'file',
      isUploaded: '',
      id: `quarter_${i}`,
      fileLabel: 'Gst',
      docType: `GST_STATEMENT_${quarterName}`,
      placeholder: quarterName,
      fileId: '',
      name: '',
      form: {
        required: `GST_STATEMENT_${quarter} is required`,
      },
    };

    lastTwoQuarter.push(dateData);
  }
  return lastTwoQuarter;
}

export async function callFlutterHandlers(data) {
  try {
    const response = await window.flutter_inappwebview.callHandler(
      'javascriptSide',
      data
    );
    return response;
  } catch (err) {
    console.log(err);
    return '';
  }
}

export function LoadScriptForRazorPay(src) {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
}

export const getColSpanValue = (span: string) => {
  const value = SpanValues.filter((v) => span === v.key);
  return value.length > 0 ? value?.[0].value : '';
};

export function formatKey(key: string) {
  return key
    ?.toLowerCase()
    .replace(/_/g, ' ') // Replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
}

export const formatObBoardingBody = (data, fields) => {
  const res = Object.entries(data || {}).reduce((acc, [key, value]) => {
    const field = fields?.find((item) => item?.id === key);
    acc[key] = field?.type === 'number' ? Number(value) : value;
    return acc;
  }, {});

  const transformAddressFields = (data: Record<string, any>) => {
    const result: Record<string, any> = {};

    const addressData = {
      addressLine1: data.addressLine1 || '',
      addressLine2: data.addressLine2 || '',
      addressLine3: data.addressLine3 || '',
      pincode: data.pincode || '',
      city: data.city || '',
      state: data.state || '',
    };

    for (const [key, value] of Object.entries(data)) {
      // Replace address-related keys with structured address object
      if (key.toLowerCase().includes('address')) {
        result[key] = addressData;
      }

      // Skip unwanted address-related keys from being added to result
      else if (
        ![
          'addressLine1',
          'addressLine2',
          'addressLine3',
          'pincode',
          'city',
          'state',
        ].includes(key)
      ) {
        result[key] = value;
      }
    }

    return result;
  };

  const finalRes = transformAddressFields(res);

  return finalRes;
};

export function LoadScript(src: string) {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
}

export const getDynamicRoutes = (type: TyType, subTy?: SubType) => {
  // const allRoutes = [
  //   { type: 'LOAN', route: '/loans' },
  //   { type: 'POST_BILL', route: '/bill-screen' },
  //   { type: 'PRE_BILL', route: '/pre-bill' },
  // ];
  const allRoutes: { [key: string]: string } = {
    LOAN: '/loans',
    POST_BILL: '/bill-screen',
    PRE_BILL: '/pre-bill',
    BBPS_DEFAULT: `/pre-bill/${subTy || ''}`,
  };

  // const route = allRoutes.find((ele) => ele.type === type);
  return allRoutes[type] || '/';
};

export const handleRedirectToSuccessFormFlutter = (
  page = '/bbps-payment-suceess'
) => {
  const intentUrl = `intent://kredmint.web.app?data=${page}#Intent;scheme=kredmint-scheme;package=com.schn9891.onecodewebnew;end`;
  // const intentUrl = `${process.env.NEXT_PUBLIC_MERCHANT}/paymentPage?data=${page}`;
  window.location.href = intentUrl;
};

export const updateSelectProps = (
  formObj: any,
  id: string,
  updatedOptions: [{ label: string; value: string; details?: any }],
  updatedId?: string
) => {
  const newForm = JSON.parse(JSON.stringify(formObj));
  const selectObj = newForm.find((ele: any) => ele?.id === id);
  if (!selectObj) return newForm;
  if (updatedId) {
    selectObj.id = updatedId;
  }
  selectObj.selectProps = updatedOptions;
  return newForm;
};

export function formatText(str: string) {
  if (!str) return;
  return str
    ?.toLowerCase() // Convert to lowercase
    ?.replace(/_/g, ' ') // Replace underscores with spaces
    ?.replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
}

export function getCookieValue(name: string) {
  const cookies = document.cookie.split('; ');
  const cookie = cookies.find((c) => c.startsWith(`${name}=`));
  return cookie ? decodeURIComponent(cookie.split('=')[1]) : null;
}

export async function oneAppCallback({ flow, intent, args }) {
  try {
    if (window?.flutter_inappwebview?.oneAppCallBack) {
      window.flutter_inappwebview.oneAppCallback({ flow, intent, args });
    } else {
      console.error('window.flutter_inappwebview.oneAppCallback not found');
    }
  } catch (error) {
    console.error('Error while calling one app call back');
  }
}

export function formatToDDMMYYYY(dateInput: Date) {
  const date = new Date(dateInput);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}
// calculate number of years from a specific date to current date
export function calculateYearsFromToday(pastDateStr: string) {
  if (!pastDateStr) return 0;
  const [day, month, year] = pastDateStr.split('-');
  const formattedDate = new Date(`${year}-${month}-${day}`);
  const msPerYear = 1000 * 60 * 60 * 24 * 365;
  const years = (Date.now() - formattedDate.getTime()) / msPerYear;
  return +years.toFixed(1);
}
// oldest date
export function getOldestDate(dates: string[]) {
  return dates?.reduce((oldest, current) => {
    const [cd, cm, cy] = current.split('-').map(Number);
    const [od, om, oy] = oldest.split('-').map(Number);
    const currDate = new Date(cy, cm - 1, cd);
    const oldDate = new Date(oy, om - 1, od);
    return currDate < oldDate ? current : oldest;
  });
}
export const calculateWaitTime = (lastTime: number) => {
  if (!lastTime) return 0;
  const now = Date.now();
  const waitTime = 24 * 60 * 60 * 1000;
  const nextTime = lastTime + waitTime;
  const timeLeftMs = nextTime - now;
  if (timeLeftMs > 0) {
    const duration = moment?.duration(timeLeftMs);
    return `${duration?.hours()}h ${duration?.minutes()}m`;
  }
  return 0;
};

export async function flutterPaymentHandlers(paymentInitRes: {
  payload: {
    pgName?: 'ORA' | 'CASH_FREE' | 'ZEAL';
    pgSessionId: string;
    orderId: string;
    meta?: { key: string; description?: string; name?: string };
    name: string;
    orderAmount: string | number;
  };
}) {
  if (!paymentInitRes?.payload) return;
  const { pgName, pgSessionId, orderId, meta, name, orderAmount } =
    paymentInitRes?.payload;
  let pgOptions = null;
  if (pgName === 'ORA') {
    pgOptions = {
      key: meta?.key, // Enter the Key ID generated from the Dashboard
      amount: orderAmount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: 'INR',
      name: meta?.name || 'Kredmint',
      description: meta?.description || 'Payment',
      image:
        'https://kredmint-public.s3.ap-south-1.amazonaws.com/kredmint-logo.png',
      order_id: pgSessionId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      handler(response: {
        razorpay_order_id?: string;
        razorpay_signature?: string;
        razorpay_payment_id?: string;
      }) {
        window.location.href = `${window.location.origin}/repayment-payment-details?pgName=ORA&pgOrderId=${response?.razorpay_order_id}&paymentSignature=${response?.razorpay_signature}&pgSessionId=${response?.razorpay_payment_id}&orderId=${orderId}`;
      },
      prefill: {
        name,
        email: '',
        contact: localStorage.getItem('phone'),
      },
      theme: {
        color: '#0A4492',
      },
    };
  } else if (pgName === 'CASH_FREE') {
    pgOptions = {
      pgSessionId,
      orderId,
    };
  } else if (['ZEAL', 'EaseBuzz'].some((ele) => pgName === ele)) {
    pgOptions = {
      pgSessionId,
      orderId,
      accessKey: pgSessionId,
    };
  }

  const response = await callFlutterHandlers({
    pgData: {
      pgName,
      pgOptions,
    },
  });
  return response;
}
export const dateIntoISO = (input: string) => {
  const [day, month, year] = input.split('-');
  const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
  const isoString = dateObj.toISOString();
  return isoString;
};

export const getImageByKey = (key: string) => {
  if (!key) return;
  const found = ImageConstants.find((item) => {
    return key?.includes(item.label);
  });

  return found ? found.value : PaymentPendingSvg; // Return the corresponding value or null if not found
};

export function formatTimeAgo(timestamp: number) {
  const now = moment();
  const past = moment(timestamp);
  const duration = moment.duration(now.diff(past));

  const years = now.diff(past, 'years');
  if (years >= 1) {
    return `${years}years ago`;
  }

  const months = now.diff(past, 'months');
  if (months >= 1) {
    return `${months}months ago`;
  }

  const days = now.diff(past, 'days');
  if (days >= 1) {
    return `${days}days ago`;
  }

  const seconds = Math.floor(duration.asSeconds());
  if (seconds < 60) {
    return `${seconds}seconds ago`;
  }
  const totalMinutes = Math.floor(duration.asMinutes());
  if (totalMinutes < 60) {
    return `${totalMinutes}minutes ago`;
  }

  const totalHours = `${duration.asHours()}`.split('.')[0];
  const decimalPart = duration.asHours() % 1;
  const remainingMinutes = Math.floor(decimalPart * 60);
  const hoursStr = String(totalHours).padStart(2, '0');
  const minutesStr = String(remainingMinutes).padStart(2, '0');
  return `${hoursStr}hours ${minutesStr}minutes ago`;
}

export function camelCaseToWords(str: string) {
  if (str.length === 0) return;
  // Insert space before each capital letter and capitalize the first letter
  const spaced = str.replace(/([A-Z])/g, ' $1');
  // Trim and capitalize first character
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
