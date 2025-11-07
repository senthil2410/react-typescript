import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  DeleteOrderResponse,
  FetchOrdersPayload,
  OrderResponse,
  OrderState,
} from "types/Order";

const initialState: OrderState = {
  list: [],
  loading: false,
  error: null,
  deleteLoading: false,
  deleteError: null,
  totalPages: 1,
  currentPage: 1,
  totalOrders: 0,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    fetchOrderRequest(state, action: PayloadAction<FetchOrdersPayload>) {
      state.loading = true;
      state.error = null;
    },
    fetchOrderSuccess(state, action: PayloadAction<OrderResponse>) {
      state.list = action.payload.result;
      state.totalPages = action.payload.totalPages;
      state.currentPage = action.payload.currentPage;
      state.totalOrders = action.payload.totalOrders;
      state.loading = false;
    },

    fetchOrderFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    deleteOrderRequest(state, action: PayloadAction<string>) {
      state.deleteLoading = true;
      state.deleteError = null;
    },
    deleteOrderSuccess(state, action: PayloadAction<DeleteOrderResponse>) {
      state.list = state.list.filter(
        (order) => order._id !== action.payload.deletedId
      );
      state.loading = false;
      state.totalOrders = Math.max(state.totalOrders - 1, 0);
      state.totalPages = Math.ceil(state.totalOrders / 10);
    },
    deleteOrderFailure(state, action: PayloadAction<string>) {
      state.deleteLoading = false;
      state.deleteError = action.payload;
    },
  },
});

export const {
  fetchOrderRequest,
  fetchOrderSuccess,
  fetchOrderFailure,
  deleteOrderRequest,
  deleteOrderSuccess,
  deleteOrderFailure,
} = orderSlice.actions;

export default orderSlice.reducer;
