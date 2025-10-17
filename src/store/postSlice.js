import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  posts: [],
  status: "idle",
  error: null,
  currentPage: 1,
  postsPerPage: 6,
  viewMode: "card",
};


export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
  return response.data;
});

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    removePost: (state, action) => {
      state.posts = state.posts.filter((post) => post.id !== action.payload);
      const totalPages = Math.ceil(state.posts.length / state.postsPerPage);
      if (state.currentPage > totalPages) {
        state.currentPage = totalPages || 1;
      }
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    toggleViewMode: (state) => {
      state.viewMode = state.viewMode === "card" ? "list" : "card";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { removePost, setCurrentPage, toggleViewMode } = postSlice.actions;
export default postSlice.reducer;
