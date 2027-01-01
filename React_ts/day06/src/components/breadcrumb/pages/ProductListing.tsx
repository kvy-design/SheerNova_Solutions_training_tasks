import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductListing() {
  type Product = {
    id: number;
    title: string;
    thumbnail: string;
  };
  const [trendingPage, setTrendingPage] = useState<Product[]>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((res) => setTrendingPage(res.products));
  }, []);
  return (
    <div>
      <h1>Product listing</h1>
      <div className="grid grid-cols-3 gap-2">
        {trendingPage.map((data) => {
          return (
            <div key={data.id} className="border">
              <h3>{data.title}</h3>
              <Link to={`/products/${data.id}`}>
                <img width={200} height={200} src={data.thumbnail} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductListing;
