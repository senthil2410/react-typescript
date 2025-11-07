import { PayloadAction } from "@reduxjs/toolkit";
import { deleteOrder, fetchOrders } from "@services/orderService";
import {
  deleteOrderFailure,
  deleteOrderRequest,
  deleteOrderSuccess,
  fetchOrderFailure,
  fetchOrderRequest,
  fetchOrderSuccess,
} from "@slice/orderSlice";
import { getErrorMessage } from "@utils/errorHandler";
import { call, put, takeLatest, takeEvery } from "redux-saga/effects";
import { DeleteOrderResponse, OrderResponse } from "types/Order";

export function* handleFetchOrders(
  request: PayloadAction<{ page?: number; pageSize?: number }>
) {
  try {
    const { page = 1, pageSize = 4 } = request.payload || {};
    const orders: OrderResponse = yield call(fetchOrders, page, pageSize);
    yield put(fetchOrderSuccess(orders));
    console.log("Fetched orders:", orders);
  } catch (error: unknown) {
    yield put(fetchOrderFailure(getErrorMessage(error)));
  }
}

function* handleDeleteOrder(action: PayloadAction<string>) {
  try {
    const response: DeleteOrderResponse = yield call(
      deleteOrder,
      action.payload
    );

    yield put(deleteOrderSuccess(response));
  } catch (error: unknown) {
    yield put(deleteOrderFailure(getErrorMessage(error)));
  }
}

export function* orderSaga() {
  yield takeLatest(fetchOrderRequest.type, handleFetchOrders);
  yield takeEvery(deleteOrderRequest.type, handleDeleteOrder);
}
