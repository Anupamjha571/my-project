import { useState, useEffect } from 'react';

const getWindowDimensions = () => {
  if (typeof window !== 'undefined') {
    const { innerWidth: width, innerHeight: height } = window;
    return { width, height };
  } else {
    return { width: 0, height: 0 };
  }
};

const useWindowDimensions = () => {
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const [isDesktopView, setIsDesktopView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const newDimensions = getWindowDimensions();
      setWindowDimensions(newDimensions);
      setIsDesktopView(newDimensions.width > 768);
    };

    // Initialize dimensions on mount
    if (typeof window !== 'undefined') {
      const initialDimensions = getWindowDimensions();
      setWindowDimensions(initialDimensions);
      setIsDesktopView(initialDimensions.width > 768);

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return { windowDimensions, isDesktopView };
};

export default useWindowDimensions;
