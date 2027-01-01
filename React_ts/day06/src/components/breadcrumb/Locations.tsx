import React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import ProductListing from "./pages/ProductListing";
import BreadCrumb from './BreadCrumb';

function Locations() {
  return (
    <div className="mt-4 border">
      <BrowserRouter>
      <BreadCrumb/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/products" element={<ProductListing />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default Locations;
