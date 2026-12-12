import { Formik, Form } from "formik";
import * as Yup from "yup";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";
import CommonTextAreaField from "@/components/common/inputTextField/CommonTextAreaField";
import CustomSelect from "@/components/common/dropdown/CustomSelect";
import CommonButton from "@/components/common/buttons/CommonButton";
import {
  ProductCategoriesRequired,
  ProductDescriptionRequired,
  ProductNameRequired,
  ProductQuantityRequired,
} from "@/constants/SchemaValidation";

const ProductSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name must be at least 2 characters").required(ProductNameRequired),
  description: Yup.string()
    .trim()
    .min(5, "Description must be at least 5 characters")
    .required(ProductDescriptionRequired),
  quantity: Yup.number()
    .typeError("Quantity must be a number")
    .integer("Quantity must be an integer")
    .min(0, "Quantity cannot be negative")
    .required(ProductQuantityRequired),
  categories: Yup.array().min(1, ProductCategoriesRequired).required(ProductCategoriesRequired),
});

const ProductForm = ({ categoryOptions = [], onSubmit, loading, onCancel }) => {
  return (
    <Formik
      initialValues={{
        name: "",
        description: "",
        quantity: "",
        categories: [],
      }}
      validationSchema={ProductSchema}
      onSubmit={onSubmit}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        setFieldValue,
        setFieldTouched,
      }) => (
        <Form className="panel space-y-4 p-6">
          <CommonInputTextField
            label="Product name"
            name="name"
            placeholder="Unique product name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
            touched={touched.name}
          />
          <CommonTextAreaField
            label="Description"
            name="description"
            placeholder="Describe the product"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.description}
            touched={touched.description}
          />
          <CommonInputTextField
            label="Quantity"
            name="quantity"
            type="number"
            min={0}
            placeholder="0"
            value={values.quantity}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.quantity}
            touched={touched.quantity}
          />
          <CustomSelect
            label="Categories"
            isMulti
            options={categoryOptions}
            value={values.categories}
            onChange={(selected) => {
              setFieldValue("categories", selected || []);
              setFieldTouched("categories", true, false);
            }}
            placeholder="Select one or more categories"
            error={errors.categories}
            touched={touched.categories}
          />
          <div className="flex flex-wrap gap-3 pt-2">
            <CommonButton type="submit" loading={loading}>
              Add product
            </CommonButton>
            <CommonButton type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </CommonButton>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ProductForm;
