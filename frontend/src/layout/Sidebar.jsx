import { NavLink } from "react-router-dom";
import { ROUTES } from "@/routes/routesConstants";

const links = [
  { to: ROUTES.PRODUCTS, label: "Products" },
  { to: ROUTES.ADD_PRODUCT, label: "Add product" },
];

const Sidebar = () => {
  return (
    <aside className="hidden w-56 shrink-0 md:block">
      <nav className="panel sticky top-24 space-y-1 p-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
