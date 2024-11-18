import { jwtDecode } from "jwt-decode";

export const isTokenExpired = (token: string) => {
  if (!token) return true; 
  try {
    const { exp } = jwtDecode(token) || {};
    return (exp ?? 0) * 1000 < Date.now(); 
  } catch (e) {
    console.error("Error decoding token:", e);
    return true;
  }
};