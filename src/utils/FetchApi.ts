import Router from 'next/router';

import { REFRESH_TOKEN_V1 } from './APIConstant';
import {
  callFlutterHandlers,
  getCookieValue,
  RefreshAuthToken,
} from './helper';

const FetchApi = async (
  url: string,
  method: string,
  headers: any,
  data?: any
) => {
  const getTokens = () => ({
    token: getCookieValue('token'),
    refreshToken: getCookieValue('refreshToken'),
  });

  const { token, refreshToken } = getTokens();

  const sanitizedHeaders = { ...headers };
  delete sanitizedHeaders?.Authorization;

  const makeRequest = async (authToken?: string) => {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...sanitizedHeaders,
        Accept: 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: data ? JSON.stringify(data) : null,
    };

    return fetch(url.replace(/\+/g, '%2B'), options);
  };

  let response = await makeRequest(token);

  // Handle unauthorized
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
  const result = await response?.json();

    if (refreshed?.access_token) {
      // Save new tokens
      document.cookie = `token=${refreshed.access_token}; path=/`;
      document.cookie = `refreshToken=${refreshed.refresh_token}; path=/`;

      // Retry original request with new token
      response = await makeRequest(refreshed.access_token);
    } else {
      if (window.flutter_inappwebview) {
        callFlutterHandlers({ logout: true });
      }

      const loginURL = '/login';

      Router.replace(loginURL);
      return;
    }
  }

  if (!response.ok) {
    try {
      const error = await response.json();
      throw error;
    } catch (err) {
      throw new Error('Something went wrong');
    }
  }

  const result = await response.json();
  return result;
};

export default FetchApi;
