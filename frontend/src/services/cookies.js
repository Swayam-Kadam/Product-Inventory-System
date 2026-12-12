import Cookies from "js-cookie";
import conf from "@/conf/conf";

export const cookieKeys = {
  TOKEN: "pi_token",
  USER: "pi_user",
};

const defaultOptions = {
  path: conf.cookiePath,
  expires: conf.cookieExpires,
};

const cookieService = {
  get(key) {
    return Cookies.get(key);
  },
  set(key, value) {
    Cookies.set(key, value, defaultOptions);
  },
  remove(key) {
    Cookies.remove(key, { path: conf.cookiePath });
  },
  clear() {
    Object.values(cookieKeys).forEach((key) => cookieService.remove(key));
  },
};

export default cookieService;
