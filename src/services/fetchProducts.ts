import { Product } from "types/Product";
import axios from "axios";
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await axios.get<Product[]>(
      "https://fakestoreapi.com/products"
    );
    return response.data;
  } catch (err) {
    console.error("Failed to  Fetch Products");
    throw err;
  }
};
