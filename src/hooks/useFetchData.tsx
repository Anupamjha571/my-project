import { callFlutterHandlers, setLocalStorage } from '@/utils/helper';

export async function PostApi(
  url: string,
  dataBody?: any,
  contentType?: string,
  accessToken?: string
) {
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': contentType || 'application/json',
      Authorization:
        accessToken || 'Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=',
    },
    body: dataBody,
  };
  try {
    const res = await fetch(url.replace(/\+/g, '%2B'), requestOptions);
    if (contentType === 'application/x-www-form-urlencoded') {
      const data = await res.json();
      return data;
    }
    setLocalStorage('number', dataBody);
    if (res.status == 401) {
      if (window.flutter_inappwebview) {
        callFlutterHandlers({
          logout: true,
        });
      }
    }
    return res;
  } catch (error) {}
}

export async function PostGSTandBankDetails(url: string, formData: any) {
  const requestOptions = {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      did: '05080095516537368704280141537360914412301668593416629',
      bn: '1',
      os: 'webos',
      dt: 'browser',
    },
    body: formData,
  };
  const res = await fetch(url.replace(/\+/g, '%2B'), requestOptions);
  return res;
}
