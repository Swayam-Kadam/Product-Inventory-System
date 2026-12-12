import Category from "../../modules/categories/schemas/category.schema.js";

const DEFAULT_CATEGORIES = [
  "Electronics",
  "Clothing",
  "Food",
  "Books",
  "Furniture",
  "Sports",
  "Beauty",
  "Toys",
];

const slugify = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const seedCategories = async () => {
  const docs = DEFAULT_CATEGORIES.map((name) => ({
    name,
    slug: slugify(name),
  }));

  for (const doc of docs) {
    await Category.updateOne({ slug: doc.slug }, { $setOnInsert: doc }, { upsert: true });
  }

  return Category.countDocuments();
};

export default seedCategories;
