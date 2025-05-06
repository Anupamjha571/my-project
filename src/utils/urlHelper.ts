import { routes } from './constants';

export const attachParams = (baseUrl: string, params: object) => {
  const url = new URL(baseUrl);
  url.search = new URLSearchParams(params).toString();
  return url;
};

export const debounce = (func) => {
  let timer;
  return function (...args) {
    const context = this;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      func.apply(context, args);
    }, 500);
  };
};

// export const getPath = (id: string) => {
//   const obj = routes.filter((val) => {
//     return val.pageType === id;
//   });
//   return obj[0]?.path || '/';
// };

export function getCurrentURL() {
  if (typeof window !== 'undefined') {
    const currentLocation = window.location;
    const { protocol } = currentLocation;
    const { host } = currentLocation;
    return `${protocol}//${host}`;
  }
  // Return a default value or handle the case where window is undefined (e.g., server-side rendering).
  return '';
}

export const getPath = (id: string) => {
  const obj = routes.filter((val) => {
    return val.pageType === id;
  });
  return obj[0]?.path || '/';
};
