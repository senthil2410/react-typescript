import React from "react";
import { Product } from "../types/Product";

interface ProductInfoProps {
  product: Product;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div>
      <div >
        <img src={product.image} alt={product.title} width="200" />
      </div>
      <div>
        <h2>{product.title}</h2>
        <p>Price: {product.price}</p>
        <p>Category: {product.category}</p>
        <p>Description: {product.description}</p>
      </div>
    </div>
  );
};

export default ProductInfo;
