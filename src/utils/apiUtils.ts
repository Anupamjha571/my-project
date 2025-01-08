export const FileUploadApi = async (
  url: string,
  method: string,
  headers: any,
  data?: any
) => {
  const options = {
    method,
    headers: {
      ...headers,
    },
    body: data,
  };

  const response = await fetch(url, options);
  // const result = await response.json();

  return response;
};
