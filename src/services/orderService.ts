import axiosInstance from "@utils/axiosInstance";
import {  OrderResponse } from "types/Order";

export const fetchOrders = async (
  page: number = 1,
  pageSize: number = 10
): Promise<OrderResponse> => {
  const response = await axiosInstance.get<OrderResponse>("/order/allorders", {
    params: { page, pageSize },
  });
  return response.data;
};

export const deleteOrder = async (id: string): Promise<string> => {
  const response = await axiosInstance.delete<string>(
    `/order/deleteorder/${id}`
  );
  return response.data;
};
