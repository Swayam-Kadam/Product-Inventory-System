import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Package } from "lucide-react";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonButton from "@/components/common/buttons/CommonButton";
import { loginUser } from "../slice/loginSlice";
import { ROUTES } from "@/routes/routesConstants";
import { APP_NAME } from "@/constants/ConstantConfig";
import {
  EmailRequired,
  EmailValidation,
  PasswordRequired,
} from "@/constants/SchemaValidation";

const LoginSchema = Yup.object({
  email: Yup.string().email(EmailValidation).required(EmailRequired),
  password: Yup.string().required(PasswordRequired),
});

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, token } = useSelector((state) => state.login);

  if (token) {
    return <Navigate to={ROUTES.PRODUCTS} replace />;
  }

  const handleSubmit = async (values) => {
    const result = await dispatch(loginUser(values));
    if (loginUser.fulfilled.match(result)) {
      toast.success("Logged in successfully");
      navigate(ROUTES.PRODUCTS);
    } else {
      toast.error(result.payload || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="panel w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
            <Package size={22} />
          </div>
          <h1 className="font-display text-2xl font-bold text-slateink-900">
            {APP_NAME}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to manage products</p>
        </div>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form className="space-y-4">
              <CommonInputTextField
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                touched={touched.email}
              />
              <CommonInputTextField
                label="Password"
                name="password"
                type="password"
                placeholder="Enter password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.password}
                touched={touched.password}
              />
              <CommonButton type="submit" className="w-full" loading={loading}>
                Sign in
              </CommonButton>
            </Form>
          )}
        </Formik>

        <p className="mt-6 text-center text-sm text-slate-500">
          New here?{" "}
          <Link to={ROUTES.REGISTER} className="font-semibold text-brand-700">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
