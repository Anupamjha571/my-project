import Router from 'next/router';

import { callFlutterHandlers } from './helper';

const FetchApi = async (
  url: string,
  method: string,
  headers: any,
  data?: any,
  responseType?: string
) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: data ? JSON.stringify(data) : null,
    responseType,
  };

  const response = await fetch(url.replace(/\+/g, '%2B'), options);

  if (response.status === 401) {
    localStorage.clear();
    if (window.flutter_inappwebview) {
      callFlutterHandlers({
        logout: true,
      });
    }
    Router.replace('/login');
    return undefined;
  }
  const result =
    responseType === 'csvFile'
      ? await response?.text()
      : await response?.json();

  return result;
};

export default FetchApi;
