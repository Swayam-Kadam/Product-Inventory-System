import { Navigate, Outlet, useLocation } from "react-router-dom";
import Cookies, { cookieKeys } from "@/services/cookies";

const RequiredAuth = () => {
  const location = useLocation();
  const token = Cookies.get(cookieKeys.TOKEN);

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default RequiredAuth;
