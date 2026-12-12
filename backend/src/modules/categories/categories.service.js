import Category from "./schemas/category.schema.js";

const categoriesService = {
  async findAll() {
    return Category.find().sort({ name: 1 }).lean();
  },

  async findByIds(ids) {
    return Category.find({ _id: { $in: ids } }).lean();
  },
};

export default categoriesService;
