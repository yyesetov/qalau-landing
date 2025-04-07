'use client';
import { useEffect, useState } from "react";

export const useDeviceType = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => setIsMobile(window.innerWidth <= breakpoint);
    console.log(window.innerWidth,breakpoint);
    
    handleResize();
  
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
};