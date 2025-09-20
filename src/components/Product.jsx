import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useParams } from "react-router-dom";
import BreadCram from "./BreadCram";
import ProductDisplay from "./ProductDisplay";
import RealtedProduct from "./RealtedProduct";

const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productId } = useParams();

  const product = all_product.find((e) => e.id === Number(productId));

  if (!product) {
    return <h2 className="text-center my-5">Product not found</h2>;
  }

  return (
    <div className="my-5">
      <BreadCram product={product} />
      <ProductDisplay product={product} />
      <RealtedProduct/>
    </div>
  );
};

export default Product;
