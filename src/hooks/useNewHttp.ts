import { useRouter } from 'next/router';
import { useState } from 'react';
import { useCookies } from 'react-cookie';

import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';

const useNewHttp = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [loader, setloader] = useState(false);
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();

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
    const newBody = isUrlEncoded ? body : body ? JSON?.stringify(body) : null;
    setloader(true);
    try {
      setErrorMessage(null);
      const response = await fetch(url.replace(/\+/g, '%2B'), {
        method,
        body: newBody,
        headers: {
          Authorization: token || `Bearer ${cookies?.token}`,
          'content-type': contentType || 'application/json',
          ...customHeaders,
        },
      });
      if (response.status === 401) {
        localStorage.clear();
        router.replace('/login');
        if (window.flutter_inappwebview) {
          callFlutterHandlers({
            logout: true,
          });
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
