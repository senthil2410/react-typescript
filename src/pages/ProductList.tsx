import React, { useMemo, useReducer } from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types/Product";
import { fetchProducts } from "@services/fetchProducts";
import { useProductFilter } from "../hooks/useProductFilter";
import CommonInput from "@components/CommonInput";
import SelectInput from "@components/SelectInput";
import Button from "@components/Button";
import { cartReducer } from "@utils/cartReducer";
import { CartState } from "types/Cart";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initialState = (): CartState => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : { products: [] };
  };

  const [cart, dispatch] = useReducer(cartReducer, { products: [] }, initialState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  const { filters, updateFilters } = useProductFilter();

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const search = product.title
        .toLowerCase()
        .includes(filters.search?.toLowerCase() || "");
      const category =
        filters.category === "all" || product.category === filters.category;
      const price =
        (!filters.minPrice || product.price >= Number(filters.minPrice)) &&
        (!filters.maxPrice || product.price <= Number(filters.maxPrice));

      return search && category && price;
    });
  }, [products, filters]);

    const handleAddToCart = (product: Product) => {
    const cartItem = { ...product, quantity: 1 };
    dispatch({ type: "ADD_ITEM", payload: cartItem });
    alert(`${product.title} is added`);
  };

  if (loading) {
    return <p>Loading product</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>All Products</h1>
      <div
        style={{ marginBottom: "1rem", display: "flex", alignItems: "center" }}
      >
        <CommonInput
          name="Search"
          type="text"
          placeholder="Search products..."
          value={filters.search || ""}
          onChange={(e) => updateFilters({ search: e.target.value })}
        />

        <SelectInput
          label="Category"
          value={filters.category || "all"}
          options={[
            { label: "All Categories", value: "all" },
            { label: "Electronics", value: "electronics" },
            { label: "Jewelery", value: "jewelery" },
            { label: "Men's Clothing", value: "men's clothing" },
            { label: "Women's Clothing", value: "women's clothing" },
          ]}
          onChange={(value: string) => updateFilters({ category: value })}
        />

        <CommonInput
          name="minprice"
          type="number"
          placeholder="Min Price"
          value={filters.minPrice || ""}
          onChange={(e) => updateFilters({ minPrice: e.target.value })}
        />
        <CommonInput
          name="maxprice"
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice || ""}
          onChange={(e) => updateFilters({ maxPrice: e.target.value })}
        />
      </div>

      <div>
        {filteredProducts.map((product) => (
          <div key={product.id}>
            <img src={product.image} alt={product.title} width="150" />
            <h3>{product.title}</h3>
            <p>Price :{product.price}</p>
            <Link to={`/products/${product.id}`}>View Details</Link>
            <Button
              label="Add to Cart"
              onClick={() => handleAddToCart(product)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
