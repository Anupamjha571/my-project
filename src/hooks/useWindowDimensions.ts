import { useEffect, useState } from 'react';

const getWindowDimensions = () => {
  if (typeof window !== 'undefined') {
    const { innerWidth: width, innerHeight: height } = window;
    return { width, height };
  }
  return { width: 0, height: 0 };
};

const useWindowDimensions = () => {
  const isClient = typeof window !== 'undefined';

  const [windowDimensions, setWindowDimensions] = useState(() =>
    isClient ? getWindowDimensions() : { width: 0, height: 0 }
  );

  const [isDesktopView, setIsDesktopView] = useState(() =>
    isClient ? getWindowDimensions().width > 768 : false
  );

  useEffect(() => {
    if (!isClient) return;

    const handleResize = () => {
      const newDimensions = getWindowDimensions();
      setWindowDimensions(newDimensions);
      setIsDesktopView(newDimensions.width > 768);
    };

    // Set initial size
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isClient]);

  return { windowDimensions, isDesktopView };
};

export default useWindowDimensions;
