import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Package } from "lucide-react";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonButton from "@/components/common/buttons/CommonButton";
import { registerUser } from "../slice/loginSlice";
import { ROUTES } from "@/routes/routesConstants";
import { APP_NAME } from "@/constants/ConstantConfig";
import {
  EmailRequired,
  EmailValidation,
  NameRequired,
  PasswordRequired,
} from "@/constants/SchemaValidation";

const RegisterSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name must be at least 2 characters").required(NameRequired),
  email: Yup.string().email(EmailValidation).required(EmailRequired),
  password: Yup.string().min(6, "Password must be at least 6 characters").required(PasswordRequired),
});

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, token } = useSelector((state) => state.login);

  if (token) {
    return <Navigate to={ROUTES.PRODUCTS} replace />;
  }

  const handleSubmit = async (values) => {
    const result = await dispatch(registerUser(values));
    if (registerUser.fulfilled.match(result)) {
      toast.success("Account created successfully");
      navigate(ROUTES.PRODUCTS);
    } else {
      toast.error(result.payload || "Registration failed");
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
            Join {APP_NAME}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Create your account to continue</p>
        </div>

        <Formik
          initialValues={{ name: "", email: "", password: "" }}
          validationSchema={RegisterSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form className="space-y-4">
              <CommonInputTextField
                label="Name"
                name="name"
                placeholder="Your name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.name}
                touched={touched.name}
              />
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
                placeholder="Minimum 6 characters"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.password}
                touched={touched.password}
              />
              <CommonButton type="submit" className="w-full" loading={loading}>
                Create account
              </CommonButton>
            </Form>
          )}
        </Formik>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to={ROUTES.LOGIN} className="font-semibold text-brand-700">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
