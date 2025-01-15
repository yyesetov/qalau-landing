import { useState,  useLayoutEffect } from 'react';

export const useDeviceType = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useLayoutEffect(() => {
    const detectDeviceType = () => {
      setIsMobile(window.outerWidth < 1100);
      setIsLoading(false); 
    };

    detectDeviceType();

    window.addEventListener('resize', detectDeviceType);

    return () => {
      window.removeEventListener('resize', detectDeviceType);
    };
  }, []);

  return { isMobile, isLoading };
};
