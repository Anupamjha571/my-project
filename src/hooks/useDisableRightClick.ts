import { useEffect } from 'react';

const UseDisableRightClick = () => {
  useEffect(() => {
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
    return () => {
      document.removeEventListener('contextmenu', (e) => {
        e.preventDefault();
      });
    };
  }, []);
};

export default UseDisableRightClick;
