import { CartAction, CartState } from "types/Cart";

export const cartReducer = (
  state: CartState ,
  action: CartAction
): CartState => {
  const products = state.products || []; 

  switch (action.type) {
    case "ADD_ITEM": {
      const existing = products.find((item) => item.id === action.payload.id);
      if (existing) {
        return {
          products: products.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return { products: [...products, action.payload] };
    }

    case "REMOVE_ITEM":
      return {
        products: products.filter((item) => item.id !== action.payload),
      };

    case "UPDATE_QUANTITY":
      return {
        products: products.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    case "CLEAR_CART":
      return { products: [] };

    default:
      return { products };
  }
};
