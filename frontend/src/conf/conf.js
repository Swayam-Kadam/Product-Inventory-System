const conf = {
  APIUrl: String(import.meta.env.VITE_REACT_APP_API_URL || ""),
  cookiePath: String(import.meta.env.VITE_REACT_APP_COOKIE_PATH || "/"),
  cookieExpires: Number(import.meta.env.VITE_REACT_APP_COOKIE_EXPIRES || 1),
};

export default conf;
