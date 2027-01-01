import React, {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
} from "react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image:string;
  quantity: number;
}

type CartAction =
  | { type: "ADD"; payload: CartItem }
  | { type: "REMOVE"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR" };

function cartReducer(state: CartItem[], action: CartAction) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "CLEAR":
      return [];
    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);
    case "UPDATE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item,
      );
    default:
      return state;
  }
}

const ShoppingCartContextValue = createContext<{
  cart: CartItem[];
  addToCart: (cart: CartItem) => void;
  clearCart: () => void;
  removeFromCart: (id: number) => void;
  updateCart: (id: number, quantity: number) => void;
  totalPrice : number
} | null>(null);

type ShoppingCartContProp = {
  children: ReactNode;
};
export default function ShoppingCartContext({
  children,
}: ShoppingCartContProp) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const totalPrice = cart.reduce((acc,curr) => acc + curr.price * curr.quantity , 0)

  function addToCart(cart: CartItem) {
    dispatch({ type: "ADD", payload: cart });
  }
  function removeFromCart(id: number) {
    dispatch({ type: "REMOVE", payload: id });
  }
  function clearCart() {
    dispatch({ type: "CLEAR" });
  }
  function updateCart(id: number, quantity: number) {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id: id, quantity: quantity },
    });
  }

  return (
    <ShoppingCartContextValue.Provider
      value={{ cart, addToCart, clearCart, removeFromCart, updateCart , totalPrice}}
    >
      {children}
    </ShoppingCartContextValue.Provider>
  );
}

export function useShoppingContx() {
  const context = useContext(ShoppingCartContextValue);
  if (!context) throw new Error("use Context outside of provider class");
  return context;
}
