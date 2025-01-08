import { useState, useEffect } from 'react';

const useEasebuzzLoadScript = (scriptSrc) => {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = scriptSrc;
    script.async = true;

    script.onload = () => {
      setIsScriptLoaded(true);
    };

    script.onerror = () => {
      console.error('Failed to load Easebuzz script');
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
      setIsScriptLoaded(false);
    };
  }, [scriptSrc]);

  return isScriptLoaded;
};

export default useEasebuzzLoadScript;
