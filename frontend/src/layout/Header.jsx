import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Package } from "lucide-react";
import { logout } from "@/modules/login/slice/loginSlice";
import { APP_NAME } from "@/constants/ConstantConfig";
import { ROUTES } from "@/routes/routesConstants";
import CommonButton from "@/components/common/buttons/CommonButton";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.login);

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to={ROUTES.PRODUCTS} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Package size={18} />
          </span>
          <span className="font-display text-lg font-semibold text-slateink-900">
            {APP_NAME}
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-slate-500 sm:inline">
            {user?.name || user?.email || "User"}
          </span>
          <CommonButton variant="secondary" onClick={handleLogout}>
            Logout
          </CommonButton>
        </div>
      </div>
    </header>
  );
};

export default Header;
