import React from "react";
import UseNotificationContext from "../../task-3/useContext/UseNotificationContext";
import products from "../Data/products";
import { useShoppingContx } from "../context/ShoppingCartContext";
import { useNavigate } from "react-router-dom";

export default function AddtoCart() {
  const { addToCart } = useShoppingContx();
  const navigate = useNavigate()
  return (
    <div className="gap-4 p-4">
      <h1 className="w-full text-2xl font-bold">Products</h1>

      <button className="text-blue-600" onClick={()=>navigate('/cart')}>Go to Cart</button>
      <div className="flex gap-4 flex-wrap">

      {products.map((item) => {
        return (
          <div key={item.id} className="w-48 rounded-lg border p-3 shadow-sm">
            <img
              src={item.image}
              alt={item.name}
              className="h-32 w-full rounded object-cover"
            />
            <p className="mt-2 font-semibold">{item.name}</p>
            <span className="text-gray-600">₹{item.price}</span>

            <button
              onClick={() => addToCart({ ...item, quantity: 1 })}
              className="mt-3 w-full rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        );
      })}
      </div>
    </div>
  );
}
