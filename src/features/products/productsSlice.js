import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { fetchAllProducts, fetchProductById } from '../../api/productaApi';

// Thunks
export const loadProducts = createAsyncThunk(
  'products/loadProducts',
  async () => {
    const data = await fetchAllProducts();
    return data;
  }
);

export const loadProductById = createAsyncThunk(
  'products/loadProductById',
  async (id) => {
    const data = await fetchProductById(id);
    return data;
  }
);

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  selectedProduct: null,
  selectedStatus: 'idle',
  search: '',
  category: 'all',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    clearSelectedProduct(state) {
      state.selectedProduct = null;
      state.selectedStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      // list
      .addCase(loadProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // single product
      .addCase(loadProductById.pending, (state) => {
        state.selectedStatus = 'loading';
        state.error = null;
      })
      .addCase(loadProductById.fulfilled, (state, action) => {
        state.selectedStatus = 'succeeded';
        state.selectedProduct = action.payload;
      })
      .addCase(loadProductById.rejected, (state, action) => {
        state.selectedStatus = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setSearch, setCategory, clearSelectedProduct } = productsSlice.actions;

// Selectors
export const selectAllProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectSearch = (state) => state.products.search;
export const selectCategory = (state) => state.products.category;
export const selectSelectedProduct = (state) => state.products.selectedProduct;
export const selectSelectedStatus = (state) => state.products.selectedStatus;

// Memoized filtered products
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectSearch, selectCategory],
  (products, search, category) => {
    const term = search.toLowerCase();
    return products.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term);

      const matchesCategory =
        category === 'all' ? true : p.category === category;

      return matchesSearch && matchesCategory;
    });
  }
);

export default productsSlice.reducer;
