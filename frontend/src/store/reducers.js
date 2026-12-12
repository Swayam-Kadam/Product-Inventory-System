import loginReducer from "@/modules/login/slice/loginSlice";
import productsReducer from "@/modules/products/slice";

const rootReducer = {
  login: loginReducer,
  products: productsReducer,
};

export default rootReducer;
