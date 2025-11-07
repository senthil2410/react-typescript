export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
}

export interface Order {
  _id: string;
  customer: Customer;
  items: OrderItem[];
  price: number;
  createdAt: string;
}

export interface OrderState {
  list: Order[];
  loading: boolean;
  error: string | null;
  deleteLoading: boolean;
  deleteError: string | null;
  totalPages: number;
  currentPage: number;
  totalOrders: number;
}

export interface OrderResponse {
  result: Order[];
  totalPages: number;
  currentPage: number;
  totalOrders: number;
}

export interface DeleteOrderResponse {
  deletedId: string;
}
export interface FetchOrdersPayload {
  page?: number;
  pageSize?: number;
}
