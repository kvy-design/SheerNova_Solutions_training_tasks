import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import products from "./Products";

import React from "react";
import ProductList from "./ProductList";

export default function DisplayProducts() {
  return (
    <div>
      
      <div className="flex gap-5">
        {products.map((data) => (
          <NavLink
            key={data.id}
            to={`/product/${data.id}`}
            className={(data) => (data.isActive ? "text-blue-600" : "")}
          >
            Product {data.id}
          </NavLink>
        ))}
      </div>

        <Routes>
          <Route path="/product/:id" element={<ProductList />} />
        </Routes>
    
    </div>
  );
}
