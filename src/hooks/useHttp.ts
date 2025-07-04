import { useRouter } from 'next/router';
import { useState } from 'react';
import { useCookies } from 'react-cookie';

import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';

const useHttp = () => {
  const [errorMessage, setErrorMessage] = useState(null);
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const sendHttpRequest = (
    url: any,
    method: string,
    body?: any,
    action?: any,
    customHeaders?: any,
    token?: string
  ) => {
    setErrorMessage(null);
    fetch(url.replace(/\+/g, '%2B'), {
      method,
      body: body ? JSON.stringify(body) : null,
      headers: {
        Authorization: token || `Bearer ${cookies?.token}`,
        'content-type': 'application/json',
        ...customHeaders,
      },
    })
      .then(async (response) => {
        if (response.status === 401) {
          localStorage.clear();
          if (window.flutter_inappwebview) {
            callFlutterHandlers({
              logout: true,
            });
          }
          router.replace('/login');
        }
        if (!response.ok) {
          const errorResponse = await response.json();
          throw (
            errorResponse?.errorMessage || new Error('Something went wrong')
          );
        }
        const data = await response.json();
        action(data, response);
        if (!response.ok) {
          throw new Error('Something went wrong');
        }
      })
      .catch((error) => {
        setErrorMessage(error);
      });
  };
  return [errorMessage, sendHttpRequest];
};

export default useHttp;
