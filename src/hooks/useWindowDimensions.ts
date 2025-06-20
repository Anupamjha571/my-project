import { useEffect, useState } from 'react';

const getWindowDimensions = () => {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
};

const useWindowDimensions = () => {
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const [isDesktopView, setIsDesktopView] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const newDimensions = getWindowDimensions();
      setWindowDimensions(newDimensions);
      setIsDesktopView(newDimensions.width > 768);
    };

    // Initialize on mount
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { windowDimensions, isDesktopView };
};

export default useWindowDimensions;
