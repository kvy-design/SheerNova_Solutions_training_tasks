import { useState } from "react";
import { useShoppingContx } from "../context/ShoppingCartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, clearCart, updateCart, totalPrice } =
    useShoppingContx();
  const [quantity, setQuantity] = useState<{ [id: number]: number }>({});
  const [update, setUpdate] = useState<number | null>(null);
  const nav = useNavigate();

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">My Cart</h1>
      <button className="flex flex-col text-blue-600" onClick={() => nav("/")}>
        Back to shopping
      </button>
      <button
        className="px-4 py-2 rounded-sm bg-blue-600 text-white font-semibold"
        onClick={() => clearCart()}
      >
        Empty All Items
      </button>

      {cart.map((item) => (
        <div key={item.id} className="flex items-center gap-4 border-b p-3">
          <img
            src={item.image}
            alt={item.name}
            className="h-16 w-16 rounded object-cover"
          />

          <div>
            <p className="font-semibold">{item.name}</p>
            <p>Rs: {item.price}</p>
            <p>Quantity: {item.quantity}</p>
          </div>
          <div className="flex gap-3 items-center">
            <span>Quantity : </span>
            <select
              value={quantity[item.id] ?? item.quantity}
              onChange={(e) => {
                setQuantity({ ...quantity, [item.id]: Number(e.target.value) });
                setUpdate(item.id);
              }}
              className="rounded border p-1"
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
            </select>
            {update === item.id && (
              <button
                className="rounded bg-green-600 px-3 py-1 text-white"
                onClick={() => {
                  updateCart(item.id, quantity[item.id]);
                  setUpdate(null);
                }}
              >
                Update
              </button>
            )}
          </div>
          <button
            className="px-4 py-2 rounded-sm bg-red-600 text-white font-semibold"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      {cart.length === 0 && <p>this cart is empty</p>}
      <p>
        Total amount is <span className="font-bold">{totalPrice}</span>
      </p>
    </div>
  );
}
