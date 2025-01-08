import { useEffect } from 'react';

const useEasebuzzLoadScript = (scriptSrc) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = scriptSrc;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [scriptSrc]);
};

export default useEasebuzzLoadScript;
