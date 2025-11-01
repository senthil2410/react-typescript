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

export const fetchProductById = async (id: number): Promise<Product> => {
  try {
    const response = await axios.get<Product>(`https://fakestoreapi.com/products/${id}`);
    return response.data;
  } catch (err:any) {
    console.error("Failed to fetch product by ID",err.message);
    throw err;
  }
}

