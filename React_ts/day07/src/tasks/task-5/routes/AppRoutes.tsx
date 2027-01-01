import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddtoCart from "../useContext/AddtoCart";
import Cart from "../useContext/Cart";
import ShoppingCartContext from "../context/ShoppingCartContext";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ShoppingCartContext>
        <Routes>
          <Route path="/" element={<AddtoCart />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </ShoppingCartContext>
    </BrowserRouter>
  );
}
