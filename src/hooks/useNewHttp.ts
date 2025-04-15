import { useRouter } from 'next/router';
import { useState } from 'react';
import { useCookies } from 'react-cookie';

import { REFRESH_TOKEN_V1 } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { RefreshAuthToken } from '@/utils/helper';

const useNewHttp = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [loader, setloader] = useState(false);
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const router = useRouter();

  function formatBody(body, isUrlEncoded: boolean | undefined) {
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
    try {
      setErrorMessage(null);
      const response = await fetch(url.replace(/\+/g, '%2B'), {
        method,
        body: newBody,
        headers: {
          Authorization: token || `Bearer ${cookies?.token}`,
          'content-type': contentType || 'application/json',
          // Version: '2.0',
          ...customHeaders,
        },
      });
      if (response.status === 401) {
        await RefreshAuthToken(
          cookies?.token,
          cookies?.refreshToken,
          REFRESH_TOKEN_V1
        );
        // CookieNames.forEach((cookie) => {
        //   removeCookie(cookie, { path: '/' });
        // });
        // await router.replace('/login');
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
