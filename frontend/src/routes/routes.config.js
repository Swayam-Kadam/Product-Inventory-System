import { ROUTES } from "./routesConstants";
import LoginPage from "@/modules/login/pages";
import SignUp from "@/modules/login/components/SignUp";
import ProductsPage from "@/modules/products/pages";
import AddProductPage from "@/modules/products/pages/AddProduct";
import AppLayout from "@/layout";
import RequiredAuth from "@/components/common/RequiredAuth";
import NotFound from "@/components/common/_404";

export const appRoutes = [
  {
    path: ROUTES.LOGIN,
    element: LoginPage,
    isPublic: true,
  },
  {
    path: ROUTES.REGISTER,
    element: SignUp,
    isPublic: true,
  },
  {
    path: "/",
    element: RequiredAuth,
    children: [
      {
        element: AppLayout,
        children: [
          {
            index: true,
            redirect: ROUTES.PRODUCTS,
          },
          {
            path: ROUTES.PRODUCTS,
            element: ProductsPage,
          },
          {
            path: ROUTES.ADD_PRODUCT,
            element: AddProductPage,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: NotFound,
    isPublic: true,
  },
];
