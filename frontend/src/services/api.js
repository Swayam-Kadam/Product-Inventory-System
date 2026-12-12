import axios from "axios";
import conf from "@/conf/conf";
import Cookies, { cookieKeys } from "./cookies";

class AxiosClient {
  constructor(baseURL) {
    this.axios = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.axios.interceptors.request.use(this._requestMiddleware);
    this.axios.interceptors.response.use(
      this._responseMiddleware,
      this._responseErr
    );
  }

  _requestMiddleware = (req) => {
    const token = Cookies.get(cookieKeys.TOKEN);
    if (token) {
      req.headers.authorization = token.startsWith("Bearer ")
        ? token
        : `Bearer ${token}`;
    }
    return req;
  };

  _responseMiddleware = (response) => response;

  _responseErr = (error) => {
    if (error?.response?.status === 401) {
      Cookies.clear();
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  };
}

export const axiosReact = new AxiosClient(conf.APIUrl).axios;
