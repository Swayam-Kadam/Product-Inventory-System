import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";
import ProductFilters from "../components/ProductFilters";
import ProductTable from "../components/ProductTable";
import Pagination from "@/components/common/Pagination";
import PageLoader from "@/components/common/loaders/PageLoader";
import CustomSweetAlert from "@/components/common/confirmationPopUp/CustomSweetAlert";
import CommonButton from "@/components/common/buttons/CommonButton";
import { deleteProduct, fetchCategories, fetchProducts } from "../slice";
import { useDebounce } from "@/utils";
import { ROUTES } from "@/routes/routesConstants";
import { PRODUCT_PAGE_SIZE } from "../constant";

const ProductsPage = () => {
  const dispatch = useDispatch();
  const { list, meta, categories, listLoading, mutating } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search.trim(), 500);

  const categoryOptions = useMemo(
    () =>
      (categories || []).map((cat) => ({
        value: cat._id,
        label: cat.name,
      })),
    [categories]
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, selectedCategories]);

  useEffect(() => {
    const params = {
      page,
      limit: PRODUCT_PAGE_SIZE,
    };
    if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
    if (selectedCategories.length) {
      params.categories = selectedCategories.map((c) => c.value).join(",");
    }
    dispatch(fetchProducts(params));
  }, [dispatch, page, debouncedSearch, selectedCategories]);

  const handleDelete = async (product) => {
    const result = await CustomSweetAlert({
      title: "Delete product?",
      text: `"${product.name}" will be permanently removed.`,
    });

    if (!result.isConfirmed) return;

    const response = await dispatch(deleteProduct(product._id));
    if (deleteProduct.fulfilled.match(response)) {
      toast.success("Product deleted successfully");
      dispatch(
        fetchProducts({
          page,
          limit: PRODUCT_PAGE_SIZE,
          search: debouncedSearch.trim() || undefined,
          categories: selectedCategories.length
            ? selectedCategories.map((c) => c.value).join(",")
            : undefined,
        })
      );
    } else {
      toast.error(response.payload || "Delete failed");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slateink-900">
            Products
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Search, filter, and manage your inventory.
          </p>
        </div>
        <Link to={ROUTES.ADD_PRODUCT}>
          <CommonButton>
            <Plus size={16} />
            Add product
          </CommonButton>
        </Link>
      </div>

      <ProductFilters
        search={search}
        onSearchChange={setSearch}
        categoryOptions={categoryOptions}
        selectedCategories={selectedCategories}
        onCategoriesChange={(value) => setSelectedCategories(value || [])}
      />

      {listLoading ? (
        <PageLoader label="Loading products..." />
      ) : (
        <>
          <ProductTable
            products={list}
            onDelete={handleDelete}
            deleting={mutating}
          />
          <Pagination
            page={meta.page}
            totalPages={meta.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
};

export default ProductsPage;
