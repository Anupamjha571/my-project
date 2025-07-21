import { useRouter } from 'next/router';
import { useState } from 'react';
import { useCookies } from 'react-cookie';

import { REFRESH_TOKEN_V1 } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers, RefreshAuthToken } from '@/utils/helper';

const useNewHttp = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [loader, setloader] = useState(false);
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const router = useRouter();

  function formatBody(body: any, isUrlEncoded: boolean | undefined) {
    if (isUrlEncoded) return body;
    if (body) return JSON.stringify(body);
    return null;
  }

  const sendHttpRequest = async (
    url: string,
    method: string,
    body?: any,
    action?: any,
    customHeaders?: any,
    token?: string | null,
    contentType?: string | null,
    isUrlEncoded?: boolean,
    cbWay: any = true
  ) => {
    const newBody = formatBody(body, isUrlEncoded);
    setloader(true);
    setErrorMessage(null);

    const makeRequest = async (authToken?: string | null) => {
      return fetch(url.replace(/\+/g, '%2B'), {
        method,
        body: newBody,
        headers: {
          Authorization:
            token ||
            (authToken ? `Bearer ${authToken}` : `Bearer ${cookies?.token}`),
          'Content-Type': contentType || 'application/json',
          ...customHeaders,
        },
      });
    };

    try {
      let response = await makeRequest();

      if (response.status === 401) {
        if (window.flutter_inappwebview) {
          callFlutterHandlers({
            logout: true,
          });
          return;
        }
        CookieNames.forEach((cookie) => {
          removeCookie(cookie, { path: '/' });
        });
        await router.replace('/login');
        return;
        const refreshed = await RefreshAuthToken(
          cookies?.token,
          cookies?.refreshToken,
          REFRESH_TOKEN_V1
        );
        if (refreshed?.access_token) {
          localStorage.setItem('token', refreshed.access_token);
          // Update the token in cookies
          setCookie('token', refreshed.access_token, { path: '/' });
          setCookie('refreshToken', refreshed.refresh_token, { path: '/' });

          response = await makeRequest(refreshed.access_token);
        } else {
          CookieNames.forEach((cookie) => {
            removeCookie(cookie, { path: '/' });
          });
          router.replace('/login');
          return;
        }
      }

      if (!response.ok) {
        const errorResponse = await response.json();
        action(errorResponse);
        throw errorResponse?.errorMessage || new Error('Something went wrong');
      }
      const data = await response.json();
      if (cbWay) {
        action(data, response);
      } else {
        return data;
      }
    } catch (e) {
      setErrorMessage(e);
    } finally {
      setloader(false);
    }
  };
  return [errorMessage, loader, sendHttpRequest];
};

export default useNewHttp;
