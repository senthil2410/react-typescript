import React, { useEffect, useReducer } from "react";
import { cartReducer } from "@utils/cartReducer";
import { CartState, CartItem } from "types/Cart";
import Button from "@components/Button";

const Cart = () => {
  const initialState = (): CartState => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : { products: [] };
  };

  const [cart, dispatch] = useReducer(
    cartReducer,
    { products: [] },
    initialState
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleRemove = (id: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const handleUpdateChange = (item: CartItem, quantity: number) => {
    if (quantity <= 0) return;
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity } });
  };

  const handleClearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <div>
      <h2>Product Cart</h2>
      <table border={1} cellPadding={5}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cart.products.map((item) => (
            <tr key={item.id}>
              <td colSpan={3}>{item.title}</td>
              <td>{item.price}</td>
              <td>
                <button
                  onClick={() => handleUpdateChange(item, item.quantity - 1)}
                >
                  -
                </button>
                {item.quantity}
                <button
                  onClick={() => handleUpdateChange(item, item.quantity + 1)}
                >
                  +
                </button>
              </td>
              <td>
                <Button label="Remove" onClick={() => handleRemove(item.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Button label="ClearCart" onClick={() => handleClearCart()} />
    </div>
  );
};

export default Cart;
