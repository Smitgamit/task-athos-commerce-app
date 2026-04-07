import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../utils/API_URL";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { getState }) => {
    const { pagination, searchText, sort, filter } = getState().products;
    const filterParam = `${filter.value ? `&filter.${filter.field_name}=${filter.value}` : ""}`;
    try {
      const res = await axios.get(
        `${BASE_URL}/search.json?siteId=scmq7n&q=${searchText}&resultsFormat=native&page=${pagination.currentPage}${sort.field ? `&sort.${sort.field}=${sort.direction}` : ""}${filterParam}`,
      );

      return res.data;
    } catch (err) {
      console.log(err);
    }
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    productsData: [],
    isLoading: false,
    error: null,
    pagination: {
      currentPage: 1,
      nextPage: null,
      previousPage: null,
      totalPages: 0,
      totalResults: 0,
      perPage: 24,
    },
    sortingList: [],
    filterList: [],
    subFilterList: [],
    searchText: "",
    sort: {},
    filter: {},
  },
  reducers: {
    nextPage: (state) => {
      if (state.pagination.nextPage) {
        state.pagination.currentPage = state.pagination.nextPage;
      }
    },

    prevPage: (state) => {
      if (state.pagination.previousPage) {
        state.pagination.currentPage = state.pagination.previousPage;
      }
    },
    pageReset: (state, action) => {
      state.pagination.currentPage = action.payload;
    },
    searchProducts: (state, action) => {
      state.searchText = action.payload;
    },
    sortingProducts: (state, action) => {
      state.sort = action.payload;
    },
    filterProducts: (state, action) => {
      state.filter = action.payload;
    },
    subFilterProducts: (state, action) => {
      state.subFilterList = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const data = action.payload;
        const {
          currentPage,
          previousPage,
          nextPage,
          totalPages,
          totalResults,
          perPage,
        } = data.pagination;

        state.isLoading = false;
        state.productsData = data?.results;
        state.sortingList = data?.sorting?.options;
        state.filterList = data?.facets.filter(
          (item) => item.multiple == "single",
        );

        state.pagination = {
          currentPage: currentPage,
          nextPage: nextPage,
          previousPage: previousPage,
          totalPages: totalPages,
          totalResults: totalResults,
          perPage: perPage,
        };
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export const {
  nextPage,
  prevPage,
  searchProducts,
  sortingProducts,
  filterProducts,
  subFilterProducts,
  pageReset,
} = productSlice.actions;

export default productSlice.reducer;
