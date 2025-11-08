import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Post, PostState } from "types/Posts";

const initialState: PostState = {
  posts: [],
  loading: false,
  error: null,
  timeout: false,
  cancelled: false,
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    fetchPostsRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.timeout = false;
      state.cancelled = false;
    },
    fetchPostsSuccess: (state, action: PayloadAction<Post[]>) => {
      state.loading = false;
      state.posts = action.payload;
    },
    fetchPostsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchPostsCancel: () => {},
    fetchPostsCancelled: (state) => {
      state.loading = false;
      state.cancelled = true;
    },
    fetchPostsTimeout: (state) => {
      state.loading = false;
      state.timeout = true;
    },
  },
});
export const {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  fetchPostsCancel,
  fetchPostsCancelled,
  fetchPostsTimeout,
} = postSlice.actions;

export default postSlice.reducer;
