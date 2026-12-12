import { Link } from "react-router-dom";
import { ROUTES } from "@/routes/routesConstants";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-4xl font-bold text-slateink-900">404</h1>
      <p className="text-slate-500">The page you are looking for does not exist.</p>
      <Link
        to={ROUTES.PRODUCTS}
        className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
      >
        Go to products
      </Link>
    </div>
  );
};

export default NotFound;
