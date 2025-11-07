import React, { useContext } from "react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductInfo from "@components/ProductInfo";
import { fetchProductById } from "@services/fetchProducts";
import { Product } from "../types/Product";
import Button from "@components/Button";
import { AuthContext } from "../contexts/AuthContext";
import { useSelector } from "react-redux";
import { RootState } from "store/store";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);


  useEffect(() => {
    if (!id) return;
    const getProduct = async () => {
      try {
        const data = await fetchProductById(Number(id));
        console.log(data);
        setProduct(data);
      } catch {
        setError("Failed to fetch product.");
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  const handleBuy = () => {
    if (isAuthenticated) {
      alert(`Product is ${product?.title} is buyed`);
    } else {
      navigate("/login");
    }
  };

  if (loading) {
    return <p>Loading product</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div>
      <ProductInfo product={product} />
      <Button type="submit" label="Buy" onClick={handleBuy}></Button>
    </div>
  );
};

export default ProductDetails;
