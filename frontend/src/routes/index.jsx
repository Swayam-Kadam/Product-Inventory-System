import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "@/modules/login/pages";
import SignUp from "@/modules/login/components/SignUp";
import ProductsPage from "@/modules/products/pages";
import AddProductPage from "@/modules/products/pages/AddProduct";
import AppLayout from "@/layout";
import RequiredAuth from "@/components/common/RequiredAuth";
import NotFound from "@/components/common/_404";
import { ROUTES } from "./routesConstants";

const AppRoutes = () => (
  <Routes>
    <Route path={ROUTES.LOGIN} element={<LoginPage />} />
    <Route path={ROUTES.REGISTER} element={<SignUp />} />

    <Route element={<RequiredAuth />}>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to={ROUTES.PRODUCTS} replace />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="addproducts" element={<AddProductPage />} />
      </Route>
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
