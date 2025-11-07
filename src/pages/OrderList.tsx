import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "store/store";
import { deleteOrderRequest, fetchOrderRequest } from "@slice/orderSlice";
import { Order } from "types/Order";
import Pagination from "@components/Pagination";
import Button from "@components/Button";
import { useSearchParams } from "react-router-dom";
import Modal from "@components/Modal";

const OrderList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading, error, totalPages } = useSelector(
    (state: RootState) => state.order
  );
  const [order, setOrder] = useState<Order | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page") || 1);
  const pageSize = 4;

  useEffect(() => {
    dispatch(fetchOrderRequest({ page: currentPage, pageSize }));
  }, [dispatch, currentPage]);

  const handlePageChange = (page: number) => {
    searchParams.set("page", String(page));
    searchParams.set("limit", String(pageSize));
    setSearchParams(searchParams);

    dispatch(fetchOrderRequest({ page, pageSize }));
  };
  const handleView = (order: Order) => {
    setOrder(order);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteOrderRequest(id));
  };

  if (loading) return <h5>Loading orders...</h5>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Orders</h2>
      <table border={1} cellPadding={7}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer Name</th>
            <th>Email</th>
            <th>Total Price</th>
            <th>Ordered Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {list.map((order) => (
            <tr key={order._id}>
              <td>{order._id}</td>
              <td>{order.customer.name}</td>
              <td>{order.customer.email}</td>
              <td>{order.price.toFixed(2)}</td>
              <td>{new Date(order.createdAt).toLocaleString()}</td>
              <td>
                <Button label="view" onClick={() => handleView(order)} />
                <Button
                  label="delete"
                  onClick={() => handleDelete(order._id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        {order && (
          <div>
            <p>Order ID {order._id}</p>
            <p>Customer {order.customer.name}</p>
            <p>Email {order.customer.email}</p>
            <p>Total Price {order.price}</p>
            <p>Created At {new Date(order.createdAt).toLocaleString()}</p>
            <h4>Products</h4>
            <ul>
              {order.items.map((item) => (
                <li key={item.productId}>
                  {item.name} - Quantity: {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderList;
