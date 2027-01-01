import React from "react";
import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import DisplayProducts from "./DisplayProducts";

export default function ProductCatalog() {
  function Products() {
    const { id } = useParams();
    return <h1> Product: {id}</h1>;
  }
  return (
    <div>
        <h1 className="text-xl text-center">ex 2 :Create a Product Catalog — /products list → /products/:id detail page with useParams</h1>
      {/* <BrowserRouter>
        <NavLink to="/product/1">Products</NavLink>
        <Routes>
            <Route path="/product/:id" element={<Products/>} />
        </Routes>
      </BrowserRouter> */}
      <DisplayProducts/>
    </div>
  );
}
