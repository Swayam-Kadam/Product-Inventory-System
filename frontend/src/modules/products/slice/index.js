import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosReact } from "@/services/api";
import { CATEGORIES, PRODUCTS } from "@/services/url";
import { getErrorMessage } from "@/utils";
import { DEFAULT_PAGE_SIZE } from "@/constants/ConstantConfig";

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.get(CATEGORIES);
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.get(PRODUCTS, { params });
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.post(PRODUCTS, payload);
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to create product"));
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.delete(`${PRODUCTS}/${id}`);
      return { id, message: data.message };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to delete product"));
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    meta: { page: 1, limit: DEFAULT_PAGE_SIZE, total: 0, totalPages: 1 },
    categories: [],
    listLoading: false,
    categoriesLoading: false,
    mutating: false,
    error: null,
  },
  reducers: {
    clearProductsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload || [];
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchProducts.pending, (state) => {
        state.listLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.listLoading = false;
        state.list = action.payload.items || [];
        state.meta = action.payload.meta || state.meta;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.listLoading = false;
        state.error = action.payload;
      })
      .addCase(createProduct.pending, (state) => {
        state.mutating = true;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.mutating = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.mutating = false;
        state.error = action.payload;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.mutating = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.mutating = false;
        state.list = state.list.filter((item) => item._id !== action.payload.id);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.mutating = false;
        state.error = action.payload;
      });
  },
});

export const { clearProductsError } = productsSlice.actions;
export default productsSlice.reducer;
