import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  type Product = {
    id: number;
    thumbnail: string;
    title: string;
    description: string;
    price: number;
  };
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const { id } = useParams();
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((res) => setProduct(res));
  }, []);

  return (
    <div>
      <h1>Products details</h1>
      <div>
        <h3>{product?.title}</h3>
        <div className="flex ">
          <div className="w-1/2">
            <img width={200} height={200} src={product?.thumbnail} />
          </div>
          <div className="flex flex-col w-1/2">
            <span>{product?.price}</span>
            <p>{product?.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
