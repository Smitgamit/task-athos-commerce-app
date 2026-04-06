import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../utils/API_URL";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { getState }) => {
    const { pagination, searchText } = getState().products;
    try {
      const res = await axios.get(
        `${BASE_URL}/search.json?siteId=scmq7n&q=${searchText}&resultsFormat=native&page=${pagination.currentPage}`,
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
    searchText: null,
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
    searchProducts: (state, action) => {
      state.searchText = action.payload;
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

export const { nextPage, prevPage, searchProducts } = productSlice.actions;

export default productSlice.reducer;
