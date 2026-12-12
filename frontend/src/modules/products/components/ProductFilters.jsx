import CustomSelect from "@/components/common/dropdown/CustomSelect";
import CommonInputTextField from "@/components/common/inputTextField/CommonInputTextField";

const ProductFilters = ({
  search,
  onSearchChange,
  categoryOptions,
  selectedCategories,
  onCategoriesChange,
}) => {
  return (
    <div className="panel grid gap-4 p-4 md:grid-cols-2">
      <CommonInputTextField
        label="Search by name"
        name="search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <CustomSelect
        label="Filter by categories"
        isMulti
        options={categoryOptions}
        value={selectedCategories}
        onChange={onCategoriesChange}
        placeholder="Any matching category"
      />
    </div>
  );
};

export default ProductFilters;
