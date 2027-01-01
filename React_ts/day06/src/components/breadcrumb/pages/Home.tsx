import React, { useEffect, useState, type JSX } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  type Product = {
    id: number;
    title: string;
    thumbnail: string;
  };
  const [trendingPage, setTrendingPage] = useState<Product[]>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((res) => res.json())
      .then((res) => setTrendingPage(res.products));
  }, []);
  return (
    <div>
      <h1>Welcome to home page</h1>
      <span>Some Trending Products</span>
      <div className="grid grid-cols-2 gap-3">
      {trendingPage.map((data): JSX.Element => {
        return (
          <div key={data.id} className="border">
            <h3>{data.title}</h3>
            <Link to={`products/${data.id}`}>
              <img width={200} height={200} src={data.thumbnail} />
            </Link>
          </div>
        );
      })}
      </div>
    </div>
  );
}
