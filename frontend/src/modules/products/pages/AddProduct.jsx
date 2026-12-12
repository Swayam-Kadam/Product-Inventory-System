import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import ProductForm from "../components/ProductForm";
import PageLoader from "@/components/common/loaders/PageLoader";
import { createProduct, fetchCategories } from "../slice";
import { ROUTES } from "@/routes/routesConstants";

const AddProductPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { categories, categoriesLoading, mutating } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const categoryOptions = useMemo(
    () =>
      (categories || []).map((cat) => ({
        value: cat._id,
        label: cat.name,
      })),
    [categories]
  );

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      name: values.name.trim(),
      description: values.description.trim(),
      quantity: Number(values.quantity),
      categories: (values.categories || []).map((c) => c.value),
    };

    const result = await dispatch(createProduct(payload));
    if (createProduct.fulfilled.match(result)) {
      toast.success("Product added successfully");
      resetForm();
      navigate(ROUTES.PRODUCTS);
    } else {
      toast.error(result.payload || "Failed to add product");
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="font-display text-2xl font-bold text-slateink-900">
          Add product
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Name must be unique. Categories are loaded from the database seeder.
        </p>
      </div>

      {categoriesLoading ? (
        <PageLoader label="Loading categories..." />
      ) : (
        <ProductForm
          categoryOptions={categoryOptions}
          onSubmit={handleSubmit}
          loading={mutating}
          onCancel={() => navigate(ROUTES.PRODUCTS)}
        />
      )}
    </div>
  );
};

export default AddProductPage;
